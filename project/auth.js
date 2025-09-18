// Authentication JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize authentication functionality
    initializeAuth();
});

function initializeAuth() {
    // Handle login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Handle signup form
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
        
        // Password strength checker
        const passwordInput = document.getElementById('password');
        if (passwordInput) {
            passwordInput.addEventListener('input', checkPasswordStrength);
        }
        
        // Confirm password validation
        const confirmPasswordInput = document.getElementById('confirmPassword');
        if (confirmPasswordInput) {
            confirmPasswordInput.addEventListener('input', validatePasswordMatch);
        }
    }

    // Handle social login buttons
    const socialButtons = document.querySelectorAll('.social-btn');
    socialButtons.forEach(button => {
        button.addEventListener('click', handleSocialLogin);
    });

    // Add input focus animations
    const inputs = document.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.addEventListener('focus', handleInputFocus);
        input.addEventListener('blur', handleInputBlur);
    });
}

function handleLogin(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const email = formData.get('email');
    const password = formData.get('password');
    const remember = formData.get('remember');

    // Show loading state
    const submitBtn = e.target.querySelector('.auth-btn.primary');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span>Signing In...</span><div class="btn-icon">⏳</div>';
    submitBtn.disabled = true;

    // Simulate API call
    setTimeout(() => {
        // Store user session (in real app, this would be handled by backend)
        const userData = {
            email: email,
            loginTime: new Date().toISOString(),
            remember: remember
        };
        
        if (remember) {
            localStorage.setItem('userSession', JSON.stringify(userData));
        } else {
            sessionStorage.setItem('userSession', JSON.stringify(userData));
        }

        // Show success message
        showNotification('Login successful! Welcome back.', 'success');
        
        // Redirect to main app
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
        
    }, 2000);
}

function handleSignup(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const firstName = formData.get('firstName');
    const lastName = formData.get('lastName');
    const email = formData.get('email');
    const password = formData.get('password');
    const confirmPassword = formData.get('confirmPassword');
    const interests = formData.get('interests');
    const terms = formData.get('terms');
    const newsletter = formData.get('newsletter');

    // Validate passwords match
    if (password !== confirmPassword) {
        showNotification('Passwords do not match!', 'error');
        return;
    }

    // Validate terms acceptance
    if (!terms) {
        showNotification('Please accept the Terms of Service', 'error');
        return;
    }

    // Show loading state
    const submitBtn = e.target.querySelector('.auth-btn.primary');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span>Creating Account...</span><div class="btn-icon">⏳</div>';
    submitBtn.disabled = true;

    // Simulate API call
    setTimeout(() => {
        // Store user data (in real app, this would be handled by backend)
        const userData = {
            firstName: firstName,
            lastName: lastName,
            email: email,
            interests: interests,
            newsletter: newsletter,
            signupTime: new Date().toISOString()
        };
        
        localStorage.setItem('userProfile', JSON.stringify(userData));
        sessionStorage.setItem('userSession', JSON.stringify({
            email: email,
            loginTime: new Date().toISOString()
        }));

        // Show success message
        showNotification('Account created successfully! Welcome to Cultural Heritage Platform.', 'success');
        
        // Redirect to main app
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
        
    }, 2500);
}

function handleSocialLogin(e) {
    const provider = e.currentTarget.textContent.trim();
    
    // Show loading state
    e.currentTarget.style.opacity = '0.7';
    e.currentTarget.style.pointerEvents = 'none';
    
    // Simulate social login
    setTimeout(() => {
        showNotification(`${provider} login will be available soon!`, 'info');
        e.currentTarget.style.opacity = '1';
        e.currentTarget.style.pointerEvents = 'auto';
    }, 1000);
}

function checkPasswordStrength(e) {
    const password = e.target.value;
    const strengthBar = document.querySelector('.strength-fill');
    const strengthText = document.querySelector('.strength-text');
    
    if (!strengthBar || !strengthText) return;
    
    let strength = 0;
    let strengthLabel = '';
    
    // Check password criteria
    if (password.length >= 8) strength += 25;
    if (/[a-z]/.test(password)) strength += 25;
    if (/[A-Z]/.test(password)) strength += 25;
    if (/[0-9]/.test(password)) strength += 25;
    if (/[^A-Za-z0-9]/.test(password)) strength += 25;
    
    // Cap at 100
    strength = Math.min(strength, 100);
    
    // Set strength label
    if (strength < 25) strengthLabel = 'Very Weak';
    else if (strength < 50) strengthLabel = 'Weak';
    else if (strength < 75) strengthLabel = 'Good';
    else if (strength < 100) strengthLabel = 'Strong';
    else strengthLabel = 'Very Strong';
    
    // Update UI
    strengthBar.style.width = strength + '%';
    strengthText.textContent = `Password strength: ${strengthLabel}`;
    
    // Update color
    if (strength < 25) strengthBar.style.background = '#ff4757';
    else if (strength < 50) strengthBar.style.background = '#ffa502';
    else if (strength < 75) strengthBar.style.background = '#ff6b35';
    else strengthBar.style.background = '#2ed573';
}

function validatePasswordMatch(e) {
    const password = document.getElementById('password').value;
    const confirmPassword = e.target.value;
    
    if (confirmPassword && password !== confirmPassword) {
        e.target.style.borderColor = '#ff4757';
        e.target.style.boxShadow = '0 0 0 3px rgba(255, 71, 87, 0.1)';
    } else {
        e.target.style.borderColor = '#e1e5e9';
        e.target.style.boxShadow = 'none';
    }
}

function handleInputFocus(e) {
    const inputGroup = e.target.closest('.form-group');
    if (inputGroup) {
        inputGroup.style.transform = 'translateY(-2px)';
        inputGroup.style.transition = 'transform 0.3s ease';
    }
}

function handleInputBlur(e) {
    const inputGroup = e.target.closest('.form-group');
    if (inputGroup) {
        inputGroup.style.transform = 'translateY(0)';
    }
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${getNotificationIcon(type)}</span>
            <span class="notification-message">${message}</span>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 16px 20px;
        border-radius: 12px;
        box-shadow: 0 8px 25px rgba(0,0,0,0.15);
        z-index: 1000;
        animation: slideInRight 0.3s ease-out;
        max-width: 400px;
        font-weight: 500;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Remove after delay
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-in';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

function getNotificationIcon(type) {
    switch (type) {
        case 'success': return '✅';
        case 'error': return '❌';
        case 'warning': return '⚠️';
        default: return 'ℹ️';
    }
}

function getNotificationColor(type) {
    switch (type) {
        case 'success': return 'linear-gradient(135deg, #2ed573, #1dd1a1)';
        case 'error': return 'linear-gradient(135deg, #ff4757, #ff3838)';
        case 'warning': return 'linear-gradient(135deg, #ffa502, #ff6348)';
        default: return 'linear-gradient(135deg, #3742fa, #2f3542)';
    }
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100%);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100%);
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 12px;
    }
    
    .notification-icon {
        font-size: 18px;
    }
    
    .notification-message {
        flex: 1;
    }
`;
document.head.appendChild(style);