/* ============================================
   EFFELIX AI INNOVATIONS - FORM HANDLER
   Contact form submission and validation
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
  const contactForm = document.getElementById('contact-form');
  
  if (contactForm) {
    // EmailJS form submission handler
    contactForm.addEventListener('submit', async function (e) {
      e.preventDefault();

      // Gather form data for validation
      const formData = new FormData(contactForm);
      const data = Object.fromEntries(formData);

      // Basic validation: required fields
      if (!data.name || !data.email || !data.business_name || !data.service || !data.message) {
        showNotification('Please fill in all required fields.', 'error');
        return;
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(data.email)) {
        showNotification('Please enter a valid email address.', 'error');
        return;
      }

      // Show loading state
      const submitButton = contactForm.querySelector('button[type="submit"]');
      const originalText = submitButton.textContent.trim();
      submitButton.textContent = 'Sending...';
      submitButton.disabled = true;

      try {
        // Send the form using EmailJS
        await emailjs.sendForm(
          'service_lo4kda5',
          'template_6knq9ot',
          contactForm
        );

        showNotification(
          "Thank you! Your inquiry has been sent successfully. We'll contact you shortly.",
          'success'
        );
        contactForm.reset();
      } catch (error) {
        console.error('EmailJS send failed:', error);
        console.error('Error details:', error?.text || error?.message || JSON.stringify(error));
        let errorMessage = 'Failed to send inquiry. Please try again.';
        
        // Provide more specific error messages
        if (error?.text?.includes('public key')) {
          errorMessage = 'Configuration error: Invalid EmailJS public key.';
        } else if (error?.text?.includes('template')) {
          errorMessage = 'Configuration error: Invalid EmailJS template ID.';
        } else if (error?.text?.includes('service')) {
          errorMessage = 'Configuration error: Invalid EmailJS service ID.';
        } else if (error?.text?.includes('Gmail_API') || error?.text?.includes('authentication')) {
          errorMessage = 'Email service error: Please reconfigure Gmail authentication in EmailJS dashboard.';
        }
        
        showNotification(errorMessage, 'error');
      } finally {
        // Restore submit button state
        submitButton.textContent = originalText;
        submitButton.disabled = false;
      }
    });
    
    // Real-time validation
    const inputs = contactForm.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
      input.addEventListener('blur', function() {
        validateField(this);
      });
      
      input.addEventListener('input', function() {
        if (this.classList.contains('error')) {
          validateField(this);
        }
      });
    });
  }
  
  // Field validation function
  function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    
    // Remove existing error state
    field.classList.remove('error');
    
    // Required field validation
    if (field.hasAttribute('required') && !value) {
      isValid = false;
    }
    
    // Email validation
    if (field.type === 'email' && value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        isValid = false;
      }
    }
    
    // Phone validation (optional field)
    if (field.type === 'tel' && value) {
      const phoneRegex = /^[\d\s\-\+\(\)]+$/;
      if (!phoneRegex.test(value) || value.length < 10) {
        isValid = false;
      }
    }
    
    // Show error state
    if (!isValid) {
      field.classList.add('error');
    }
    
    return isValid;
  }
  
  // Notification function
  function showNotification(message, type) {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
      existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.innerHTML = `
      <div class="notification__content">
        <svg class="notification__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          ${type === 'success' 
            ? '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline>'
            : '<circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line>'
          }
        </svg>
        <span>${message}</span>
      </div>
    `;
    
    // Add styles
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      max-width: 400px;
      padding: 16px 20px;
      background: ${type === 'success' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)'};
      border: 1px solid ${type === 'success' ? 'rgba(16, 185, 129, 0.3)' : 'rgba(239, 68, 68, 0.3)'};
      border-radius: 12px;
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      color: ${type === 'success' ? '#10b981' : '#ef4444'};
      font-size: 14px;
      font-weight: 500;
      z-index: 10000;
      animation: slideInRight 0.3s ease-out;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
    `;
    
    // Add animation keyframes if not exists
    if (!document.getElementById('notification-styles')) {
      const style = document.createElement('style');
      style.id = 'notification-styles';
      style.textContent = `
        @keyframes slideInRight {
          from {
            transform: translateX(400px);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        
        @keyframes slideOutRight {
          from {
            transform: translateX(0);
            opacity: 1;
          }
          to {
            transform: translateX(400px);
            opacity: 0;
          }
        }
        
        .notification__content {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .notification__icon {
          width: 20px;
          height: 20px;
          flex-shrink: 0;
        }
        
        .notification--error {
          background: rgba(239, 68, 68, 0.1);
          border-color: rgba(239, 68, 68, 0.3);
          color: #ef4444;
        }
        
        .notification--success {
          background: rgba(16, 185, 129, 0.1);
          border-color: rgba(16, 185, 129, 0.3);
          color: #10b981;
        }
        
        .form-input.error,
        .form-select.error,
        .form-textarea.error {
          border-color: #ef4444 !important;
          box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1) !important;
        }
      `;
      document.head.appendChild(style);
    }
    
    // Add to page
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
      notification.style.animation = 'slideOutRight 0.3s ease-out';
      setTimeout(() => {
        notification.remove();
      }, 300);
    }, 5000);
    
    // Click to dismiss
    notification.addEventListener('click', () => {
      notification.style.animation = 'slideOutRight 0.3s ease-out';
      setTimeout(() => {
        notification.remove();
      }, 300);
    });
  }
});

/* ==========================================
   SMOOTH SCROLL FOR ANCHOR LINKS
   ========================================== */
document.addEventListener('DOMContentLoaded', function() {
   const anchorLinks = document.querySelectorAll('a[href^="#"]');
   
   anchorLinks.forEach(link => {
     link.addEventListener('click', function(e) {
       const targetId = this.getAttribute('href');
       
       if (targetId === '#') return;
       
       const targetElement = document.querySelector(targetId);
       
       if (targetElement) {
         e.preventDefault();
         
         const navHeight = document.querySelector('nav')?.offsetHeight || 80;
         const targetPosition = targetElement.offsetTop - navHeight;
         
         window.scrollTo({
           top: targetPosition,
           behavior: 'smooth'
         });
       }
     });
   });
});

/* ==========================================
    NAVBAR SCROLL EFFECT
    ========================================== */
document.addEventListener('DOMContentLoaded', function() {
   const nav = document.querySelector('nav');
   let lastScroll = 0;
   
   if (nav) {
     window.addEventListener('scroll', () => {
       const currentScroll = window.pageYOffset;
       
       if (currentScroll > 100) {
         nav.classList.add('nav--scrolled');
       } else {
         nav.classList.remove('nav--scrolled');
       }
       
       lastScroll = currentScroll;
     });
   }
});