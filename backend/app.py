from flask import Flask, jsonify, request, render_template, session, redirect, url_for, flash, send_from_directory, make_response
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from flask_login import LoginManager, UserMixin, login_user, logout_user, login_required, current_user
from werkzeug.security import generate_password_hash, check_password_hash
from werkzeug.utils import secure_filename
from datetime import datetime, timedelta
import os
import json
import uuid
import qrcode
from io import BytesIO
import base64

# Initialize Flask app
app = Flask(__name__, 
           static_folder='../static',
           template_folder='../templates')

# App configuration
app.config['SECRET_KEY'] = 'nemsu-fun-run-secret-key'
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///database.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['UPLOAD_FOLDER'] = '../static/uploads'

# Initialize extensions
db = SQLAlchemy(app)
CORS(app)
login_manager = LoginManager()
login_manager.init_app(app)
login_manager.login_view = 'login'

# Ensure upload directory exists
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

# Models
class User(UserMixin, db.Model):
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(256), nullable=False)
    full_name = db.Column(db.String(100), nullable=False)
    contact_number = db.Column(db.String(20), nullable=True)
    gender = db.Column(db.String(10), nullable=True)
    profile_picture = db.Column(db.String(255), nullable=True)
    role = db.Column(db.String(20), default='participant')
    registrations = db.relationship('Registration', backref='user', lazy=True)

    def set_password(self, password):
        self.password_hash = generate_password_hash(password)
        
    def check_password(self, password):
        return check_password_hash(self.password_hash, password)

class Admin(UserMixin, db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    password_hash = db.Column(db.String(256), nullable=False)
    name = db.Column(db.String(100), nullable=False)
    role = db.Column(db.String(20), default='administrator')
    
    def set_password(self, password):
        self.password_hash = generate_password_hash(password)
        
    def check_password(self, password):
        return check_password_hash(self.password_hash, password)

class Registration(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    category = db.Column(db.String(10), nullable=False)  # 3K, 5K, 10K
    registration_date = db.Column(db.DateTime, default=datetime.utcnow)
    payment_status = db.Column(db.String(20), default='pending')  # pending, paid
    bib_number = db.Column(db.String(10), unique=True, nullable=True)
    tshirt_size = db.Column(db.String(5), default='M')  # S, M, L, XL

# User loader for Flask-Login
@login_manager.user_loader
def load_user(user_id):
    # Check if it's a user or admin
    if session.get('user_type') == 'admin':
        return Admin.query.get(int(user_id))
    return User.query.get(int(user_id))

# Routes for HTML pages
@app.route('/')
def index():
    return render_template('index.html')

@app.route('/login')
def login_page():
    return render_template('login.html')

@app.route('/register')
def register_page():
    return render_template('login.html', tab='signup')

@app.route('/participant-dashboard')
@login_required
def participant_dashboard():
    if session.get('user_type') != 'user':
        return redirect(url_for('login_page'))
    
    # Get user's registration if any
    registration = Registration.query.filter_by(user_id=current_user.id).first()
    
    return render_template('participant_dashboard.html', registration=registration)

@app.route('/admin-dashboard')
@login_required
def admin_dashboard():
    if session.get('user_type') != 'admin':
        return redirect(url_for('login_page', tab='admin'))
    
    # Get statistics for dashboard
    total_registrations = Registration.query.count()
    
    # Calculate total revenue
    registrations = Registration.query.all()
    total_revenue = 0
    for reg in registrations:
        if reg.payment_status == 'paid':
            if reg.category == '3K':
                total_revenue += 350
            elif reg.category == '5K':
                total_revenue += 450
            elif reg.category == '10K':
                total_revenue += 550
    
    pending_payments = Registration.query.filter_by(payment_status='pending').count()
    
    # For demo purposes, let's say 60% of registrations have picked up their kits
    kits_distributed = int(total_registrations * 0.6)
    
    stats = {
        'total_registrations': total_registrations,
        'total_revenue': total_revenue,
        'pending_payments': pending_payments,
        'kits_distributed': kits_distributed
    }
    
    # Get all participants for the table
    participants_data = db.session.query(Registration, User).join(User).all()
    
    participants = [{
        'id': user.id,
        'name': user.full_name,
        'email': user.email,
        'category': registration.category,
        'registration_date': registration.registration_date,
        'payment_status': registration.payment_status,
        'bib_number': registration.bib_number,
        'tshirt_size': registration.tshirt_size
    } for registration, user in participants_data]
    
    return render_template('admin_dashboard.html', stats=stats, participants=participants)

@app.route('/about')
def about():
    return render_template('about.html')

@app.route('/contact')
def contact():
    return render_template('contact.html')

@app.route('/events')
def events():
    return render_template('events.html')

# API Routes
@app.route('/api/register', methods=['POST'])
def register():
    data = request.get_json()
    
    # Check if email already exists
    if User.query.filter_by(email=data['email']).first():
        return jsonify({'success': False, 'message': 'Email already exists'}), 400
    
    new_user = User(
        email=data['email'],
        full_name=data['fullName'],
        contact_number=data['contactNumber'],
        gender=data['gender']
    )
    new_user.set_password(data['password'])
    
    db.session.add(new_user)
    db.session.commit()
    
    return jsonify({'success': True, 'message': 'User registered successfully'}), 201

@app.route('/api/login', methods=['POST'])
def login():
    data = request.get_json()
    user = User.query.filter_by(email=data['email']).first()
    
    if not user or not user.check_password(data['password']):
        return jsonify({'success': False, 'message': 'Invalid credentials'}), 401
    
    login_user(user)
    session['user_type'] = 'user'
    
    return jsonify({
        'success': True,
        'user': {
            'id': user.id,
            'email': user.email,
            'fullName': user.full_name,
            'contactNumber': user.contact_number,
            'gender': user.gender,
            'profilePicture': user.profile_picture
        }
    })

@app.route('/api/admin/login', methods=['POST'])
def admin_login():
    data = request.get_json()
    admin = Admin.query.filter_by(username=data['username']).first()
    
    if not admin or not admin.check_password(data['password']):
        return jsonify({'success': False, 'message': 'Invalid credentials'}), 401
    
    login_user(admin)
    session['user_type'] = 'admin'
    
    return jsonify({
        'success': True,
        'admin': {
            'id': admin.id,
            'username': admin.username,
            'name': admin.name,
            'role': admin.role
        }
    })

@app.route('/api/logout')
@login_required
def logout():
    logout_user()
    session.pop('user_type', None)
    return redirect(url_for('index'))

@app.route('/api/user/profile', methods=['GET'])
@login_required
def get_profile():
    if session.get('user_type') != 'user':
        return jsonify({'success': False, 'message': 'Unauthorized'}), 401
        
    registration = Registration.query.filter_by(user_id=current_user.id).first()
    
    return jsonify({
        'success': True,
        'user': {
            'id': current_user.id,
            'email': current_user.email,
            'fullName': current_user.full_name,
            'contactNumber': current_user.contact_number,
            'gender': current_user.gender,
            'profilePicture': current_user.profile_picture,
            'registration': {
                'category': registration.category if registration else None,
                'registrationDate': registration.registration_date.isoformat() if registration else None,
                'paymentStatus': registration.payment_status if registration else None,
                'bibNumber': registration.bib_number if registration else None,
                'tshirtSize': registration.tshirt_size if registration else None
            } if registration else None
        }
    })

@app.route('/api/user/profile', methods=['PUT'])
@login_required
def update_profile():
    if session.get('user_type') != 'user':
        return jsonify({'success': False, 'message': 'Unauthorized'}), 401
    
    data = request.get_json()
    current_user.full_name = data['fullName']
    current_user.contact_number = data['contactNumber']
    
    db.session.commit()
    
    return jsonify({'success': True, 'message': 'Profile updated successfully'})

@app.route('/api/user/upload-profile-picture', methods=['POST'])
@login_required
def upload_profile_picture():
    if session.get('user_type') != 'user':
        return jsonify({'success': False, 'message': 'Unauthorized'}), 401
    
    if 'profile_picture' not in request.files:
        return jsonify({'success': False, 'message': 'No file part'}), 400
    
    file = request.files['profile_picture']
    if file.filename == '':
        return jsonify({'success': False, 'message': 'No selected file'}), 400
    
    if file:
        filename = secure_filename(f"{current_user.id}_{uuid.uuid4()}_{file.filename}")
        file_path = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file.save(file_path)
        
        current_user.profile_picture = filename
        db.session.commit()
        
        return jsonify({
            'success': True, 
            'message': 'Profile picture uploaded successfully',
            'filename': filename
        })

@app.route('/api/register-event', methods=['POST'])
@login_required
def register_event():
    if session.get('user_type') != 'user':
        return jsonify({'success': False, 'message': 'Unauthorized'}), 401
    
    data = request.get_json()
    
    # Check if already registered
    if Registration.query.filter_by(user_id=current_user.id).first():
        return jsonify({'success': False, 'message': 'Already registered for an event'}), 400
    
    # Generate BIB number
    prefix = data['category'][0]  # First character of category (3, 5, 10)
    random_number = uuid.uuid4().int % 9000 + 1000  # Random 4-digit number
    bib_number = f"{prefix}{random_number}"
    
    new_registration = Registration(
        user_id=current_user.id,
        category=data['category'],
        payment_status='paid',  # Assuming payment is made at registration time
        bib_number=bib_number,
        tshirt_size=data.get('tshirtSize', 'M')
    )
    
    db.session.add(new_registration)
    db.session.commit()
    
    return jsonify({
        'success': True, 
        'message': 'Registration successful',
        'registration': {
            'category': new_registration.category,
            'registrationDate': new_registration.registration_date.isoformat(),
            'paymentStatus': new_registration.payment_status,
            'bibNumber': new_registration.bib_number,
            'tshirtSize': new_registration.tshirt_size
        }
    })

@app.route('/api/generate-qrcode', methods=['POST'])
@login_required
def generate_qrcode():
    if session.get('user_type') != 'user':
        return jsonify({'success': False, 'message': 'Unauthorized'}), 401
    
    registration = Registration.query.filter_by(user_id=current_user.id).first()
    
    if not registration:
        return jsonify({'success': False, 'message': 'Not registered for any event'}), 400
    
    # Generate QR Code
    qr_data = {
        'id': current_user.id,
        'name': current_user.full_name,
        'email': current_user.email,
        'category': registration.category,
        'bibNumber': registration.bib_number
    }
    
    qr = qrcode.QRCode(
        version=1,
        error_correction=qrcode.constants.ERROR_CORRECT_L,
        box_size=10,
        border=4,
    )
    qr.add_data(json.dumps(qr_data))
    qr.make(fit=True)
    
    img = qr.make_image(fill_color="black", back_color="white")
    
    # Convert to base64
    buffered = BytesIO()
    img.save(buffered)
    img_str = base64.b64encode(buffered.getvalue()).decode()
    
    return jsonify({
        'success': True,
        'qrcode': f"data:image/png;base64,{img_str}"
    })

@app.route('/api/admin/participants')
@login_required
def get_participants():
    if session.get('user_type') != 'admin':
        return jsonify({'success': False, 'message': 'Unauthorized'}), 401
    
    registrations = db.session.query(Registration, User).join(User).all()
    
    participants = [{
        'id': user.id,
        'name': user.full_name,
        'email': user.email,
        'category': registration.category,
        'registrationDate': registration.registration_date.isoformat(),
        'paymentStatus': registration.payment_status,
        'bibNumber': registration.bib_number,
        'tshirtSize': registration.tshirt_size
    } for registration, user in registrations]
    
    return jsonify({
        'success': True,
        'participants': participants
    })

@app.route('/api/admin/participants/<int:participant_id>')
@login_required
def get_participant(participant_id):
    if session.get('user_type') != 'admin':
        return jsonify({'success': False, 'message': 'Unauthorized'}), 401
    
    user = User.query.get(participant_id)
    
    if not user:
        return jsonify({'success': False, 'message': 'Participant not found'}), 404
    
    registration = Registration.query.filter_by(user_id=participant_id).first()
    
    return jsonify({
        'success': True,
        'participant': {
            'id': user.id,
            'name': user.full_name,
            'email': user.email,
            'contactNumber': user.contact_number,
            'gender': user.gender,
            'category': registration.category if registration else None,
            'registrationDate': registration.registration_date.isoformat() if registration else None,
            'paymentStatus': registration.payment_status if registration else None,
            'bibNumber': registration.bib_number if registration else None,
            'tshirtSize': registration.tshirt_size if registration else None
        }
    })

@app.route('/api/generate-receipt')
@login_required
def generate_receipt():
    if session.get('user_type') != 'user':
        return jsonify({'success': False, 'message': 'Unauthorized'}), 401
    
    registration = Registration.query.filter_by(user_id=current_user.id).first()
    
    if not registration:
        return jsonify({'success': False, 'message': 'Not registered for any event'}), 400
    
    # Load and encode the logo
    try:
        logo_path = os.path.join(os.path.dirname(__file__), '..', 'static', 'images', 'nemsu logo.jpg')
        with open(logo_path, 'rb') as logo_file:
            encoded_logo = base64.b64encode(logo_file.read()).decode('utf-8')
    except Exception as e:
        # If there's an error loading the logo, use an empty string
        print(f"Error loading logo: {e}")
        encoded_logo = ""
    
    # Create a simple HTML receipt
    receipt_html = f"""
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <title>NEMSU Fun Run - Receipt</title>
        <style>
            body {{ font-family: Arial, sans-serif; margin: 40px; }}
            .receipt {{ border: 1px solid #ccc; padding: 20px; max-width: 800px; margin: 0 auto; }}
            .header {{ text-align: center; margin-bottom: 20px; }}
            .logo {{ width: 60px; height: 60px; border-radius: 50%; background-color: white; padding: 4px; }}
            .receipt-title {{ font-size: 24px; font-weight: bold; margin: 10px 0; }}
            .receipt-subtitle {{ font-size: 16px; color: #666; }}
            .details {{ margin: 30px 0; }}
            .details-row {{ display: flex; margin-bottom: 10px; }}
            .details-label {{ width: 200px; font-weight: bold; }}
            .details-value {{ flex: 1; }}
            .footer {{ margin-top: 50px; text-align: center; color: #666; font-size: 14px; }}
        </style>
    </head>
    <body>
        <div class="receipt">
            <div class="header">
                <img src="data:image/jpeg;base64,{encoded_logo}" alt="NEMSU Logo" class="logo">
                <h1 class="receipt-title">NEMSU Fun Run 2025</h1>
                <p class="receipt-subtitle">Official Registration Receipt</p>
            </div>
            <div class="details">
                <div class="details-row">
                    <div class="details-label">Receipt Number:</div>
                    <div class="details-value">R-{registration.id:04d}</div>
                </div>
                <div class="details-row">
                    <div class="details-label">Date:</div>
                    <div class="details-value">{registration.registration_date.strftime('%B %d, %Y')}</div>
                </div>
                <div class="details-row">
                    <div class="details-label">Participant Name:</div>
                    <div class="details-value">{current_user.full_name}</div>
                </div>
                <div class="details-row">
                    <div class="details-label">Email:</div>
                    <div class="details-value">{current_user.email}</div>
                </div>
                <div class="details-row">
                    <div class="details-label">Race Category:</div>
                    <div class="details-value">{registration.category}</div>
                </div>
                <div class="details-row">
                    <div class="details-label">Bib Number:</div>
                    <div class="details-value">{registration.bib_number}</div>
                </div>
                <div class="details-row">
                    <div class="details-label">T-shirt Size:</div>
                    <div class="details-value">{registration.tshirt_size}</div>
                </div>
                <div class="details-row">
                    <div class="details-label">Amount Paid:</div>
                    <div class="details-value">₱{get_registration_price(registration.category)}</div>
                </div>
                <div class="details-row">
                    <div class="details-label">Payment Status:</div>
                    <div class="details-value">{registration.payment_status.upper()}</div>
                </div>
            </div>
            <div class="footer">
                <p>Thank you for registering for NEMSU Fun Run 2025!</p>
                <p>For inquiries, please contact: funrun@nemsu.edu.ph</p>
            </div>
        </div>
    </body>
    </html>
    """
    
    # Create a response with the receipt
    response = make_response(receipt_html)
    response.headers['Content-Type'] = 'text/html'
    response.headers['Content-Disposition'] = f'attachment; filename=NEMSU_Fun_Run_Receipt_{registration.bib_number}.html'
    
    return response

# Helper function to get price based on category
def get_registration_price(category):
    prices = {
        '3K': 350,
        '5K': 450,
        '10K': 550
    }
    return prices.get(category, 0)

@app.route('/api/admin/participants/<int:participant_id>', methods=['PUT'])
@login_required
def update_participant(participant_id):
    if session.get('user_type') != 'admin':
        return jsonify({'success': False, 'message': 'Unauthorized'}), 401
    
    data = request.get_json()
    user = User.query.get(participant_id)
    
    if not user:
        return jsonify({'success': False, 'message': 'Participant not found'}), 404
    
    # Update user details
    if 'fullName' in data:
        user.full_name = data['fullName']
    if 'email' in data:
        # Check if the new email already exists
        if data['email'] != user.email and User.query.filter_by(email=data['email']).first():
            return jsonify({'success': False, 'message': 'Email already exists'}), 400
        user.email = data['email']
    if 'contactNumber' in data:
        user.contact_number = data['contactNumber']
    if 'gender' in data:
        user.gender = data['gender']
    
    # Update registration details
    registration = Registration.query.filter_by(user_id=participant_id).first()
    if registration:
        if 'category' in data:
            registration.category = data['category']
        if 'paymentStatus' in data:
            registration.payment_status = data['paymentStatus']
        if 'tshirtSize' in data:
            registration.tshirt_size = data['tshirtSize']
        if 'bibNumber' in data:
            # Check if the new bib number already exists
            if data['bibNumber'] != registration.bib_number and Registration.query.filter_by(bib_number=data['bibNumber']).first():
                return jsonify({'success': False, 'message': 'Bib number already exists'}), 400
            registration.bib_number = data['bibNumber']
    
    db.session.commit()
    
    return jsonify({
        'success': True,
        'message': 'Participant updated successfully',
        'participant': {
            'id': user.id,
            'name': user.full_name,
            'email': user.email,
            'contactNumber': user.contact_number,
            'gender': user.gender,
            'category': registration.category if registration else None,
            'registrationDate': registration.registration_date.isoformat() if registration else None,
            'paymentStatus': registration.payment_status if registration else None,
            'bibNumber': registration.bib_number if registration else None,
            'tshirtSize': registration.tshirt_size if registration else None
        }
    })

@app.route('/api/admin/participants/<int:participant_id>', methods=['DELETE'])
@login_required
def delete_participant(participant_id):
    if session.get('user_type') != 'admin':
        return jsonify({'success': False, 'message': 'Unauthorized'}), 401
    
    user = User.query.get(participant_id)
    
    if not user:
        return jsonify({'success': False, 'message': 'Participant not found'}), 404
    
    # Delete registration first (due to foreign key constraint)
    registration = Registration.query.filter_by(user_id=participant_id).first()
    if registration:
        db.session.delete(registration)
    
    # Delete user
    db.session.delete(user)
    db.session.commit()
    
    return jsonify({
        'success': True,
        'message': 'Participant deleted successfully'
    })

@app.route('/api/admin/export-participants')
@login_required
def export_participants():
    if session.get('user_type') != 'admin':
        return jsonify({'success': False, 'message': 'Unauthorized'}), 401
    
    registrations = db.session.query(Registration, User).join(User).all()
    
    # Create CSV data
    csv_data = [
        "Full Name,Email,Category,Bib Number,Registration Date,Payment Status,T-shirt Size"
    ]
    
    for registration, user in registrations:
        csv_data.append(
            f"{user.full_name},{user.email},{registration.category},"
            f"{registration.bib_number},{registration.registration_date.strftime('%Y-%m-%d %H:%M:%S')},"
            f"{registration.payment_status},{registration.tshirt_size}"
        )
    
    # Create response with CSV file
    response = make_response("\n".join(csv_data))
    response.headers["Content-Disposition"] = "attachment; filename=participants.csv"
    response.headers["Content-Type"] = "text/csv"
    
    return response

@app.route('/api/admin/stats')
@login_required
def get_admin_stats():
    if session.get('user_type') != 'admin':
        return jsonify({'success': False, 'message': 'Unauthorized'}), 401
    
    # Get category distribution
    category_stats = {}
    for category in ['3K', '5K', '10K']:
        count = Registration.query.filter_by(category=category).count()
        category_stats[category] = count
    
    # Get registration trend (past 7 days)
    trend_stats = []
    today = datetime.now().date()
    
    for i in range(7, -1, -1):
        date = today - timedelta(days=i)
        next_date = today - timedelta(days=i-1) if i > 0 else today + timedelta(days=1)
        
        count = Registration.query.filter(
            Registration.registration_date >= date,
            Registration.registration_date < next_date
        ).count()
        
        trend_stats.append({
            'date': date.strftime('%Y-%m-%d'),
            'count': count
        })
    
    return jsonify({
        'success': True,
        'categoryDistribution': category_stats,
        'registrationTrend': trend_stats
    })

# Create admin user if none exists
@app.before_request
def create_admin():
    if not Admin.query.filter_by(username='admin').first():
        admin = Admin(username='admin', name='Admin User', role='administrator')
        admin.set_password('admin123')
        db.session.add(admin)
        db.session.commit()
        print("Default admin user created")

# Initialize database
with app.app_context():
    db.create_all()

# Serve static files
@app.route('/static/<path:filename>')
def serve_static(filename):
    return send_from_directory('../static', filename)

if __name__ == '__main__':
    app.run(debug=True, port=5000) 