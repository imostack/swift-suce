// ============================================
// COMPLETE FORM SECURITY & INTEGRATION SCRIPT
// ============================================
// This script provides comprehensive frontend security for all forms
// including validation, sanitization, spam protection, and third-party integration

// ============================================
// 1. INPUT SANITIZATION
// ============================================
const FormSecurity = {
  // Sanitize input to prevent XSS attacks
  sanitizeInput(input) {
    const div = document.createElement('div');
    div.textContent = input;
    return div.innerHTML;
  },

  // Validate email format
  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  // Validate phone number (Nigerian format)
  isValidPhone(phone) {
    const phoneRegex = /^(\+234|0)[789][01]\d{8}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
  },

  // Detect SQL injection patterns
  containsSQLInjection(input) {
    const sqlPatterns = [
      /(\bSELECT\b|\bUNION\b|\bDROP\b|\bINSERT\b|\bUPDATE\b|\bDELETE\b)/i,
      /('|"|;|--|\*|\/\*|\*\/)/,
      /(\bOR\b|\bAND\b)\s+\d+\s*=\s*\d+/i
    ];
    return sqlPatterns.some(pattern => pattern.test(input));
  },

  // Detect XSS attack patterns
  containsXSS(input) {
    const xssPatterns = [
      /<script[^>]*>.*?<\/script>/gi,
      /javascript:/gi,
      /on\w+\s*=/gi, // onerror=, onclick=, etc.
      /<iframe/gi,
      /<object/gi,
      /<embed/gi
    ];
    return xssPatterns.some(pattern => pattern.test(input));
  },

  // Comprehensive input validation
  validateInput(input, type = 'text') {
    // Check for empty input
    if (!input || input.trim() === '') {
      return { valid: false, error: 'This field is required' };
    }

    // Check for malicious patterns
    if (this.containsSQLInjection(input)) {
      return { valid: false, error: 'Invalid input detected' };
    }

    if (this.containsXSS(input)) {
      return { valid: false, error: 'Invalid input detected' };
    }

    // Type-specific validation
    switch(type) {
      case 'email':
        if (!this.isValidEmail(input)) {
          return { valid: false, error: 'Please enter a valid email address' };
        }
        break;
      case 'phone':
        if (!this.isValidPhone(input)) {
          return { valid: false, error: 'Please enter a valid phone number' };
        }
        break;
      case 'text':
        if (input.length < 2) {
          return { valid: false, error: 'Input too short (minimum 2 characters)' };
        }
        if (input.length > 100) {
          return { valid: false, error: 'Input too long (maximum 100 characters)' };
        }
        break;
      case 'textarea':
        if (input.length < 10) {
          return { valid: false, error: 'Message too short (minimum 10 characters)' };
        }
        if (input.length > 1000) {
          return { valid: false, error: 'Message too long (maximum 1000 characters)' };
        }
        break;
    }

    return { valid: true, error: null };
  }
};

// ============================================
// 2. RATE LIMITING & SPAM PROTECTION
// ============================================
const RateLimiter = {
  submissions: {},

  // Check if user is submitting too frequently
  canSubmit(formId, limitMinutes = 1) {
    const now = Date.now();
    const lastSubmission = this.submissions[formId];

    if (lastSubmission) {
      const timeDiff = (now - lastSubmission) / 1000 / 60; // in minutes
      if (timeDiff < limitMinutes) {
        const waitTime = Math.ceil(limitMinutes - timeDiff);
        return { 
          allowed: false, 
          message: `Please wait ${waitTime} minute(s) before submitting again` 
        };
      }
    }

    this.submissions[formId] = now;
    return { allowed: true, message: null };
  },

  // Reset rate limit for a form
  reset(formId) {
    delete this.submissions[formId];
  }
};

// ============================================
// 3. HONEYPOT SPAM TRAP
// ============================================
// Add this hidden field to your forms to catch bots
function createHoneypot(formId) {
  const honeypot = document.createElement('input');
  honeypot.type = 'text';
  honeypot.name = 'website'; // Bots often fill this
  honeypot.style.display = 'none';
  honeypot.tabIndex = -1;
  honeypot.autocomplete = 'off';
  
  const form = document.getElementById(formId);
  if (form) {
    form.appendChild(honeypot);
  }
}

// Check if honeypot was filled (indicates bot)
function isBot(formElement) {
  const honeypot = formElement.querySelector('input[name="website"]');
  return honeypot && honeypot.value !== '';
}

// ============================================
// 4. FORM SUBMISSION HANDLER
// ============================================
class SecureFormHandler {
  constructor(formId, options = {}) {
    this.formId = formId;
    this.form = document.getElementById(formId);
    this.options = {
      endpoint: options.endpoint || '', // Formspree/Web3Forms URL
      rateLimitMinutes: options.rateLimitMinutes || 1,
      showNotifications: options.showNotifications !== false,
      onSuccess: options.onSuccess || null,
      onError: options.onError || null
    };

    if (this.form) {
      this.init();
    }
  }

  init() {
    // Add honeypot
    createHoneypot(this.formId);

    // Add submit handler
    this.form.addEventListener('submit', (e) => this.handleSubmit(e));

    // Add real-time validation
    this.addRealTimeValidation();
  }

  addRealTimeValidation() {
    const inputs = this.form.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
      if (input.name !== 'website') { // Skip honeypot
        input.addEventListener('blur', () => this.validateField(input));
      }
    });
  }

  validateField(field) {
    const type = field.type === 'email' ? 'email' : 
                 field.type === 'tel' ? 'phone' : 
                 field.tagName.toLowerCase() === 'textarea' ? 'textarea' : 'text';
    
    const validation = FormSecurity.validateInput(field.value, type);
    
    if (!validation.valid) {
      this.showFieldError(field, validation.error);
      return false;
    } else {
      this.clearFieldError(field);
      return true;
    }
  }

  showFieldError(field, message) {
    // Remove existing error
    this.clearFieldError(field);

    // Add error class
    field.style.borderColor = '#e74c3c';

    // Create error message
    const error = document.createElement('div');
    error.className = 'field-error';
    error.style.color = '#e74c3c';
    error.style.fontSize = '0.875rem';
    error.style.marginTop = '0.25rem';
    error.textContent = message;

    field.parentNode.appendChild(error);
  }

  clearFieldError(field) {
    field.style.borderColor = '';
    const error = field.parentNode.querySelector('.field-error');
    if (error) {
      error.remove();
    }
  }

  async handleSubmit(e) {
    e.preventDefault();

    // Check for bot
    if (isBot(this.form)) {
      console.log('Bot detected');
      return;
    }

    // Check rate limit
    const rateCheck = RateLimiter.canSubmit(this.formId, this.options.rateLimitMinutes);
    if (!rateCheck.allowed) {
      this.showNotification(rateCheck.message, 'warning');
      return;
    }

    // Validate all fields
    const inputs = this.form.querySelectorAll('input:not([name="website"]), textarea, select');
    let isValid = true;

    inputs.forEach(input => {
      if (input.hasAttribute('required')) {
        if (!this.validateField(input)) {
          isValid = false;
        }
      }
    });

    if (!isValid) {
      this.showNotification('Please fix the errors in the form', 'error');
      return;
    }

    // Get and sanitize form data
    const formData = new FormData(this.form);
    const sanitizedData = {};

    formData.forEach((value, key) => {
      if (key !== 'website') { // Exclude honeypot
        sanitizedData[key] = FormSecurity.sanitizeInput(value);
      }
    });

    // Show loading state
    const submitButton = this.form.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.disabled = true;
    submitButton.textContent = 'Submitting...';

    try {
      // Submit to endpoint (Formspree, Web3Forms, etc.)
      const response = await fetch(this.options.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(sanitizedData)
      });

      if (response.ok) {
        this.showNotification('Form submitted successfully!', 'success');
        this.form.reset();
        
        if (this.options.onSuccess) {
          this.options.onSuccess(sanitizedData);
        }
      } else {
        throw new Error('Submission failed');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      this.showNotification('Submission failed. Please try again.', 'error');
      
      if (this.options.onError) {
        this.options.onError(error);
      }
    } finally {
      // Reset button
      submitButton.disabled = false;
      submitButton.textContent = originalText;
    }
  }

  showNotification(message, type = 'info') {
    if (!this.options.showNotifications) return;

    // Remove existing notification
    const existing = document.querySelector('.form-notification');
    if (existing) existing.remove();

    // Create notification
    const notification = document.createElement('div');
    notification.className = 'form-notification';
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 1rem 1.5rem;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      z-index: 10000;
      animation: slideIn 0.3s ease;
      max-width: 400px;
    `;

    // Set color based on type
    const colors = {
      success: { bg: '#10b981', text: '#fff' },
      error: { bg: '#ef4444', text: '#fff' },
      warning: { bg: '#f59e0b', text: '#fff' },
      info: { bg: '#3b82f6', text: '#fff' }
    };

    const color = colors[type] || colors.info;
    notification.style.backgroundColor = color.bg;
    notification.style.color = color.text;
    notification.textContent = message;

    // Add animation
    const style = document.createElement('style');
    style.textContent = `
      @keyframes slideIn {
        from {
          transform: translateX(400px);
          opacity: 0;
        }
        to {
          transform: translateX(0);
          opacity: 1;
        }
      }
    `;
    document.head.appendChild(style);

    document.body.appendChild(notification);

    // Auto remove after 5 seconds
    setTimeout(() => {
      notification.style.animation = 'slideIn 0.3s ease reverse';
      setTimeout(() => notification.remove(), 300);
    }, 5000);
  }
}

// ============================================
// 5. RECAPTCHA INTEGRATION (OPTIONAL)
// ============================================
// Add this to your HTML <head>:
// <script src="https://www.google.com/recaptcha/api.js" async defer></script>

class RecaptchaHandler {
  constructor(siteKey) {
    this.siteKey = siteKey;
  }

  // Add reCAPTCHA to form
  addToForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return;

    const recaptchaDiv = document.createElement('div');
    recaptchaDiv.className = 'g-recaptcha';
    recaptchaDiv.setAttribute('data-sitekey', this.siteKey);
    
    const submitButton = form.querySelector('button[type="submit"]');
    form.insertBefore(recaptchaDiv, submitButton);
  }

  // Verify reCAPTCHA response
  verify() {
    if (typeof grecaptcha === 'undefined') {
      console.warn('reCAPTCHA not loaded');
      return true; // Allow submission if reCAPTCHA fails to load
    }

    const response = grecaptcha.getResponse();
    if (!response) {
      alert('Please complete the reCAPTCHA');
      return false;
    }
    return true;
  }
}

// ============================================
// 6. USAGE EXAMPLES
// ============================================

// Example 1: Driver Registration Form
// Replace 'YOUR_FORMSPREE_ID' with your actual Formspree form ID
// Get it from: https://formspree.io/forms (after signup)
/*
const driverForm = new SecureFormHandler('driverForm', {
  endpoint: 'https://formspree.io/f/YOUR_FORMSPREE_ID',
  rateLimitMinutes: 2,
  onSuccess: (data) => {
    console.log('Driver registered:', data);
    // Redirect or show custom message
  }
});
*/

// Example 2: Contact Form
/*
const contactForm = new SecureFormHandler('contactForm', {
  endpoint: 'https://formspree.io/f/YOUR_FORMSPREE_ID',
  rateLimitMinutes: 1,
  onSuccess: () => {
    window.location.href = '/thank-you.html';
  }
});
*/

// Example 3: Newsletter Form
/*
const newsletterForm = new SecureFormHandler('newsletterForm', {
  endpoint: 'https://formspree.io/f/YOUR_FORMSPREE_ID',
  rateLimitMinutes: 5,
  showNotifications: true
});
*/

// Example 4: With reCAPTCHA (get site key from Google reCAPTCHA)
/*
const recaptcha = new RecaptchaHandler('YOUR_RECAPTCHA_SITE_KEY');
recaptcha.addToForm('contactForm');

const contactFormWithCaptcha = new SecureFormHandler('contactForm', {
  endpoint: 'https://formspree.io/f/YOUR_FORMSPREE_ID',
  onSuccess: (data) => {
    if (recaptcha.verify()) {
      console.log('Form submitted with reCAPTCHA verification');
    }
  }
});
*/

// ============================================
// 7. INITIALIZE YOUR FORMS
// ============================================
// Add this after the script is loaded

document.addEventListener('DOMContentLoaded', function() {
  
  // STEP 1: Sign up for Formspree at https://formspree.io
  // STEP 2: Create a form and get your form ID
  // STEP 3: Replace 'YOUR_FORMSPREE_ID' below with your actual ID
  
  // Driver Registration Form
  if (document.getElementById('driverForm')) {
    new SecureFormHandler('driverForm', {
      endpoint: 'https://formspree.io/f/YOUR_FORMSPREE_ID', // REPLACE THIS
      rateLimitMinutes: 2
    });
  }

  // Contact Form
  if (document.getElementById('contactForm')) {
    new SecureFormHandler('contactForm', {
      endpoint: 'https://formspree.io/f/YOUR_FORMSPREE_ID', // REPLACE THIS
      rateLimitMinutes: 1
    });
  }

  // Newsletter Form
  if (document.getElementById('newsletterForm')) {
    new SecureFormHandler('newsletterForm', {
      endpoint: 'https://formspree.io/f/YOUR_FORMSPREE_ID', // REPLACE THIS
      rateLimitMinutes: 5
    });
  }
});

// ============================================
// 8. EXPORT FOR USE
// ============================================
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    FormSecurity,
    RateLimiter,
    SecureFormHandler,
    RecaptchaHandler
  };
}