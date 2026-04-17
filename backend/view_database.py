import sqlite3
import os

print("\n==== NEMSU Fun Run Database Viewer ====\n")

# Connect to the SQLite database
try:
    conn = sqlite3.connect('instance/database.db')
    cursor = conn.cursor()
    print("Connected to database.db successfully!\n")
except Exception as e:
    print(f"Error connecting to database: {e}")
    exit(1)

try:
    # Display Admin users
    print("\n[1] ADMIN USERS")
    print("-" * 50)
    cursor.execute("SELECT id, username, name, role FROM admin")
    admin_rows = cursor.fetchall()
    
    if not admin_rows:
        print("No admin users found.")
    else:
        for row in admin_rows:
            print(f"ID: {row[0]}")
            print(f"Username: {row[1]}")
            print(f"Name: {row[2]}")
            print(f"Role: {row[3]}")
            print("-" * 50)
        print(f"Total admin users: {len(admin_rows)}\n")
    
    # Display Regular users
    print("\n[2] REGISTERED USERS")
    print("-" * 50)
    cursor.execute("SELECT id, email, full_name, contact_number, gender, role FROM user")
    user_rows = cursor.fetchall()
    
    if not user_rows:
        print("No regular users found.")
    else:
        for i, row in enumerate(user_rows):
            print(f"User #{i+1}:")
            print(f"ID: {row[0]}")
            print(f"Email: {row[1]}")
            print(f"Full Name: {row[2]}")
            print(f"Contact: {row[3] if row[3] else 'Not provided'}")
            print(f"Gender: {row[4] if row[4] else 'Not provided'}")
            print(f"Role: {row[5]}")
            print("-" * 50)
        print(f"Total users: {len(user_rows)}\n")
    
    # Display Registrations
    print("\n[3] EVENT REGISTRATIONS")
    print("-" * 50)
    cursor.execute("""
        SELECT r.id, u.full_name, u.email, r.category, r.payment_status, r.bib_number, r.tshirt_size 
        FROM registration r 
        JOIN user u ON r.user_id = u.id
    """)
    reg_rows = cursor.fetchall()
    
    if not reg_rows:
        print("No event registrations found.")
    else:
        for i, row in enumerate(reg_rows):
            print(f"Registration #{i+1}:")
            print(f"ID: {row[0]}")
            print(f"Name: {row[1]}")
            print(f"Email: {row[2]}")
            print(f"Category: {row[3]}")
            print(f"Payment Status: {row[4]}")
            print(f"BIB Number: {row[5]}")
            print(f"T-Shirt Size: {row[6]}")
            print("-" * 50)
        print(f"Total registrations: {len(reg_rows)}\n")

except Exception as e:
    print(f"Error querying database: {e}")

finally:
    conn.close()
    print("\nDatabase view complete!")
    
input("\nPress Enter to exit...") 