// DOM Elements
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navMenu = document.getElementById('nav-menu');
    
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }
    
    // Tabs functionality
    initTabs();
    
    // Form validation
    const forms = document.querySelectorAll('form[data-validate="true"]');
    forms.forEach(form => {
        form.addEventListener('submit', validateForm);
    });
    
    // Modal functionality
    initModals();
    
    // Toast messages
    initToasts();
    
    // Initialize password toggle buttons
    initPasswordToggles();
});

// Tabs Functionality
function initTabs() {
    const tabGroups = document.querySelectorAll('.tabs');
    
    tabGroups.forEach(tabGroup => {
        const tabs = tabGroup.querySelectorAll('.tab');
        const contents = tabGroup.querySelectorAll('.tab-content');
        
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const target = tab.dataset.target;
                
                // Deactivate all tabs and contents
                tabs.forEach(t => t.classList.remove('active'));
                contents.forEach(c => c.classList.remove('active'));
                
                // Activate clicked tab and its content
                tab.classList.add('active');
                tabGroup.querySelector(`.tab-content[data-id="${target}"]`)?.classList.add('active');
            });
        });
    });
}

// Form Validation
function validateForm(e) {
    const form = e.target;
    let isValid = true;
    
    // Reset previous validation states
    form.querySelectorAll('.form-error').forEach(el => el.remove());
    form.querySelectorAll('.form-input.invalid').forEach(el => el.classList.remove('invalid'));
    
    // Email validation
    const emailInputs = form.querySelectorAll('input[type="email"]');
    emailInputs.forEach(input => {
        if (!validateEmail(input.value)) {
            showInputError(input, 'Please enter a valid email address');
            isValid = false;
        }
    });
    
    // Required fields
    const requiredInputs = form.querySelectorAll('[required]');
    requiredInputs.forEach(input => {
        if (!input.value.trim()) {
            showInputError(input, 'This field is required');
            isValid = false;
        }
    });
    
    // Password confirmation
    const passwordInput = form.querySelector('input[name="password"]');
    const confirmPasswordInput = form.querySelector('input[name="confirmPassword"]');
    
    if (passwordInput && confirmPasswordInput) {
        if (passwordInput.value !== confirmPasswordInput.value) {
            showInputError(confirmPasswordInput, 'Passwords do not match');
            isValid = false;
        }
    }
    
    // Prevent form submission if invalid
    if (!isValid) {
        e.preventDefault();
    }
    
    return isValid;
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showInputError(inputElement, message) {
    inputElement.classList.add('invalid');
    const errorDiv = document.createElement('div');
    errorDiv.className = 'form-error';
    errorDiv.textContent = message;
    inputElement.parentNode.appendChild(errorDiv);
}

// Modal Functionality
function initModals() {
    const modalTriggers = document.querySelectorAll('[data-modal-target]');
    const closeButtons = document.querySelectorAll('[data-modal-close]');
    
    modalTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const targetId = trigger.dataset.modalTarget;
            const modal = document.getElementById(targetId);
            openModal(modal);
        });
    });
    
    closeButtons.forEach(button => {
        button.addEventListener('click', () => {
            const modal = button.closest('.modal');
            closeModal(modal);
        });
    });
    
    // Close modal when clicking outside content
    document.addEventListener('click', e => {
        if (e.target.classList.contains('modal')) {
            closeModal(e.target);
        }
    });
}

function openModal(modal) {
    if (!modal) return;
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden'; // Prevent scrolling when modal is open
    
    // Add closing with ESC key
    document.addEventListener('keydown', closeModalOnEscape);
}

function closeModal(modal) {
    if (!modal) return;
    modal.style.display = 'none';
    document.body.style.overflow = '';
    
    // Remove ESC key listener
    document.removeEventListener('keydown', closeModalOnEscape);
}

function closeModalOnEscape(e) {
    if (e.key === 'Escape') {
        const openModals = document.querySelectorAll('.modal[style="display: flex;"]');
        openModals.forEach(modal => closeModal(modal));
    }
}

// Toast Notifications
function initToasts() {
    // Find any toast containers
    const toastContainer = document.querySelector('.toast-container');
    
    // Create container if it doesn't exist
    if (!toastContainer) {
        const container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
}

function showToast(message, type = 'info', duration = 3000) {
    let container = document.querySelector('.toast-container');
    
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
    
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    
    container.appendChild(toast);
    
    // Animate in
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);
    
    // Auto dismiss
    setTimeout(() => {
        toast.classList.remove('show');
        
        // Remove from DOM after animation
        toast.addEventListener('transitionend', () => {
            container.removeChild(toast);
        });
    }, duration);
}

// API Helpers
async function apiRequest(url, method = 'GET', data = null) {
    const options = {
        method,
        headers: {
            'Content-Type': 'application/json'
        },
        credentials: 'same-origin' // Send cookies
    };
    
    if (data && (method === 'POST' || method === 'PUT')) {
        options.body = JSON.stringify(data);
    }
    
    try {
        const response = await fetch(url, options);
        const result = await response.json();
        
        if (!response.ok) {
            throw new Error(result.message || 'API request failed');
        }
        
        return result;
    } catch (error) {
        console.error('API Request Error:', error);
        showToast(error.message || 'An error occurred', 'error');
        throw error;
    }
}

// Login functionality
async function login(email, password) {
    try {
        const response = await apiRequest('/api/login', 'POST', { email, password });
        
        if (response.success) {
            showToast('Login successful', 'success');
            window.location.href = '/participant-dashboard';
        }
    } catch (error) {
        console.error('Login failed:', error);
    }
}

// Registration functionality
async function register(userData) {
    try {
        const response = await apiRequest('/api/register', 'POST', userData);
        
        if (response.success) {
            showToast('Registration successful', 'success');
            // Redirect to login or dashboard
            window.location.href = '/login';
        }
    } catch (error) {
        console.error('Registration failed:', error);
    }
}

// Admin login functionality
async function adminLogin(username, password) {
    try {
        const response = await apiRequest('/api/admin/login', 'POST', { username, password });
        
        if (response.success) {
            showToast('Admin login successful', 'success');
            window.location.href = '/admin-dashboard';
        }
    } catch (error) {
        console.error('Admin login failed:', error);
        throw error;
    }
}

// Logout functionality
async function logout() {
    try {
        await apiRequest('/api/logout');
        window.location.href = '/';
    } catch (error) {
        console.error('Logout failed:', error);
    }
}

// File upload helper
async function uploadFile(url, file, additionalData = {}) {
    const formData = new FormData();
    formData.append('file', file);
    
    // Add any additional data
    for (const [key, value] of Object.entries(additionalData)) {
        formData.append(key, value);
    }
    
    try {
        const response = await fetch(url, {
            method: 'POST',
            body: formData,
            credentials: 'same-origin'
        });
        
        const result = await response.json();
        
        if (!response.ok) {
            throw new Error(result.message || 'File upload failed');
        }
        
        return result;
    } catch (error) {
        console.error('File upload error:', error);
        showToast(error.message || 'File upload failed', 'error');
        throw error;
    }
}

// QR code generation for event registration
function generateQRCode(data, elementId) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    // Clear previous content
    element.innerHTML = '';
    
    // Generate QR code (using API or library)
    apiRequest('/api/generate-qrcode', 'POST', { data })
        .then(response => {
            if (response.qrcode) {
                const img = document.createElement('img');
                img.src = response.qrcode;
                img.alt = 'QR Code';
                img.className = 'qr-code-img';
                element.appendChild(img);
            }
        })
        .catch(error => {
            console.error('QR code generation failed:', error);
        });
}

// Chart rendering helper (can be expanded with a charting library)
function renderChart(containerId, data, type = 'bar') {
    // This is a placeholder for chart rendering
    // In a real implementation, you would use a charting library like Chart.js
    console.log('Rendering chart:', { containerId, data, type });
}

// Password toggle functionality
function initPasswordToggles() {
    const toggleButtons = document.querySelectorAll('.password-toggle');
    
    toggleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const passwordInput = this.parentElement.querySelector('input');
            const icon = this.querySelector('i');
            
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                passwordInput.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });
    });
}

// Export functions to global scope for use in inline scripts
window.login = login;
window.register = register;
window.adminLogin = adminLogin;
window.logout = logout;
window.showToast = showToast;
window.uploadFile = uploadFile;
window.generateQRCode = generateQRCode;
window.renderChart = renderChart; 