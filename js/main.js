// Mobile Navigation Toggle
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');
const navLinks = document.getElementById('navLinks');

if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => {
    mainNav.classList.toggle('nav-open');

    // Optional: toggle links animation/state
    if (navLinks) {
      navLinks.classList.toggle('active');
    }
  });
}

// Scroll Effect for Navigation
let lastScroll = 0;
const nav = document.getElementById('mainNav');

window.addEventListener('scroll', function() {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > 100) {
    nav.style.padding = '0.8rem 0';
    nav.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
  } else {
    nav.style.padding = '1.2rem 0';
    nav.style.boxShadow = 'none';
  }
  
  lastScroll = currentScroll;
});

// CTA Button Interaction
const downloadBtn = document.getElementById('downloadBtn');

if (downloadBtn) {
  downloadBtn.addEventListener('click', function() {
    // Add your download/redirect logic here
    console.log('Download App clicked');
    // Example: window.location.href = 'your-app-store-link';
  });
}

// Parallax Effect for Decorative Elements
window.addEventListener('scroll', function() {
  const scrolled = window.pageYOffset;
  const decorations = document.querySelectorAll('.hero-decoration');
  
  decorations.forEach(function(decoration, index) {
    const speed = 0.3 + (index * 0.1);
    decoration.style.transform = 'translateY(' + (scrolled * speed) + 'px)';
  });
});

// Visual Card Tilt Effect
const visualCard = document.querySelector('.visual-card');

if (visualCard) {
  visualCard.addEventListener('mousemove', function(e) {
    const rect = visualCard.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;
    
    visualCard.style.transform = 'perspective(1000px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg)';
  });
  
  visualCard.addEventListener('mouseleave', function() {
    visualCard.style.transform = 'perspective(1000px) rotateY(-5deg)';
  });
}

// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.2,
  rootMargin: '0px 0px -50px 0px'
};

const stepObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }, index * 100);
    }
  });
}, observerOptions);

// Apply initial styles and observe
const steps = document.querySelectorAll('.hiw-step');
steps.forEach((step) => {
  step.style.opacity = '0';
  step.style.transform = 'translateY(30px)';
  step.style.transition = 'opacity 0.6s ease, transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
  stepObserver.observe(step);
});

// Header animation
const header = document.querySelector('.hiw-header');
if (header) {
  header.style.opacity = '0';
  header.style.transform = 'translateY(-20px)';
  header.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
  
  const headerObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);
  
  headerObserver.observe(header);
}

// CTA button ripple effect
const ctaButton = document.querySelector('.hiw-cta-button');
if (ctaButton) {
  ctaButton.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.style.position = 'absolute';
    ripple.style.borderRadius = '50%';
    ripple.style.background = 'rgba(255, 255, 255, 0.5)';
    ripple.style.transform = 'scale(0)';
    ripple.style.animation = 'ripple-effect 0.6s ease-out';
    ripple.style.pointerEvents = 'none';
    
    this.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
  });
  
  const style = document.createElement('style');
  style.textContent = `
    @keyframes ripple-effect {
      to {
        transform: scale(2);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);
}

// Add sequential animation to step icons on hover
steps.forEach((step, index) => {
  step.addEventListener('mouseenter', function() {
    const icon = this.querySelector('.hiw-icon-container');
    if (icon) {
      icon.style.animation = 'icon-bounce 0.6s ease';
    }
  });
  
  step.addEventListener('mouseleave', function() {
    const icon = this.querySelector('.hiw-icon-container');
    if (icon) {
      icon.style.animation = '';
    }
  });
});

const iconBounceStyle = document.createElement('style');
iconBounceStyle.textContent = `
  @keyframes icon-bounce {
    0%, 100% { transform: scale(1.15) rotate(5deg) translateY(0); }
    50% { transform: scale(1.15) rotate(5deg) translateY(-10px); }
  }
`;
document.head.appendChild(iconBounceStyle);

// Intersection Observer for benefit cards
const benefitObserverOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const benefitCards = document.querySelectorAll('.benefit-card');

const cardObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }, index * 100);
      cardObserver.unobserve(entry.target);
    }
  });
}, benefitObserverOptions);

benefitCards.forEach((card) => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(30px)';
  card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  cardObserver.observe(card);
});

// Trust badge counter animation
const trustBadge = document.querySelector('.trust-badge');
const statNumbers = document.querySelectorAll('.stat-number');

const animateCounter = (element, target) => {
  const duration = 2000;
  const start = 0;
  const startTime = performance.now();
  
  const isPercentage = target.includes('%');
  const isPlusSign = target.includes('+');
  const numericValue = parseInt(target.replace(/[^0-9]/g, ''));
  
  const updateCounter = (currentTime) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    const easeOutQuad = progress * (2 - progress);
    const currentValue = Math.floor(easeOutQuad * numericValue);
    
    let displayValue = currentValue.toString();
    if (currentValue >= 1000) {
      displayValue = (currentValue / 1000).toFixed(1) + 'K';
    }
    
    if (isPlusSign) displayValue += '+';
    if (isPercentage) displayValue += '%';
    
    element.textContent = displayValue;
    
    if (progress < 1) {
      requestAnimationFrame(updateCounter);
    } else {
      element.textContent = target;
    }
  };
  
  requestAnimationFrame(updateCounter);
};

const badgeObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      statNumbers.forEach((stat) => {
        const target = stat.textContent;
        animateCounter(stat, target);
      });
      badgeObserver.unobserve(entry.target);
    }
  });
}, benefitObserverOptions);

if (trustBadge) {
  badgeObserver.observe(trustBadge);
}

// Parallax effect for decorative backgrounds
let ticking = false;

const updateParallax = () => {
  const scrolled = window.pageYOffset;
  const decorations = document.querySelectorAll('.bg-decoration');
  
  decorations.forEach((decoration, index) => {
    const speed = (index + 1) * 0.1;
    const yPos = scrolled * speed;
    decoration.style.transform = `translateY(${yPos}px)`;
  });
  
  ticking = false;
};

window.addEventListener('scroll', () => {
  if (!ticking) {
    window.requestAnimationFrame(updateParallax);
    ticking = true;
  }
});

const businessCTA = document.getElementById('businessCTA');
const driverCTA = document.getElementById('driverCTA');

businessCTA.addEventListener('click', function() {
  console.log('Business CTA clicked');
  // Add your business redirect logic here
});

driverCTA.addEventListener('click', function() {
  console.log('Driver CTA clicked');
  // Add your driver redirect logic here
});

const calloutObserverOptions = {
  threshold: 0.3,
  rootMargin: '0px'
};

const fadeInObserver = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, calloutObserverOptions);

const cards = document.querySelectorAll('.callout-card');
cards.forEach(function(card) {
  card.style.opacity = '0';
  card.style.transform = 'translateY(30px)';
  card.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
  fadeInObserver.observe(card);
});

// Add smooth entrance animation when section comes into view
const appSection = document.querySelector('.sucexpress-app-download-section');

const appSectionObserverOptions = {
  threshold: 0.2,
  rootMargin: '0px'
};

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, appSectionObserverOptions);

if (appSection) {
  appSection.style.opacity = '0';
  appSection.style.transform = 'translateY(30px)';
  appSection.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
  sectionObserver.observe(appSection);
}

// Add click tracking for app store buttons
const appButtons = document.querySelectorAll('.app-store-button');
appButtons.forEach(button => {
  button.addEventListener('click', (e) => {
    e.preventDefault();
    
    // Create ripple effect
    const ripple = document.createElement('div');
    ripple.style.position = 'absolute';
    ripple.style.width = '20px';
    ripple.style.height = '20px';
    ripple.style.background = 'rgba(255, 255, 255, 0.5)';
    ripple.style.borderRadius = '50%';
    ripple.style.transform = 'translate(-50%, -50%)';
    ripple.style.pointerEvents = 'none';
    ripple.style.animation = 'ripple-effect 0.6s ease-out';
    
    const rect = button.getBoundingClientRect();
    ripple.style.left = (e.clientX - rect.left) + 'px';
    ripple.style.top = (e.clientY - rect.top) + 'px';
    
    button.appendChild(ripple);
    
    setTimeout(() => {
      ripple.remove();
    }, 600);
    
    // In production, redirect to actual app store
    console.log('Button clicked:', button.classList.contains('apple-button') ? 'App Store' : 'Google Play');
  });
});

// Add CSS for ripple animation
const style = document.createElement('style');
style.textContent = `
  @keyframes ripple-effect {
    to {
      width: 300px;
      height: 300px;
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// Parallax effect for floating shapes
let scrollPos = 0;

window.addEventListener('scroll', () => {
  if (!appSection) return;
  
  const rect = appSection.getBoundingClientRect();
  if (rect.top < window.innerHeight && rect.bottom > 0) {
    scrollPos = window.pageYOffset;
    const shapes = appSection.querySelectorAll('.floating-shape');
    
    shapes.forEach((shape, index) => {
      const speed = 0.5 + (index * 0.2);
      const yPos = -(scrollPos * speed) / 10;
      shape.style.transform = `translateY(${yPos}px)`;
    });
  }
});

// Add hover effect enhancement for phone mockup
const phoneFrame = document.querySelector('.phone-frame');
if (phoneFrame) {
  phoneFrame.addEventListener('mouseenter', () => {
    phoneFrame.style.transform = 'translateY(-10px) scale(1.05)';
    phoneFrame.style.transition = 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
  });
  
  phoneFrame.addEventListener('mouseleave', () => {
    phoneFrame.style.transform = 'translateY(0) scale(1)';
  });
}

// Contact Form Submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;
    const subject = document.getElementById('contactSubject').value;
    const message = document.getElementById('contactMessage').value;
    
    // Simulate form submission
    console.log('Contact Form Submitted:', { name, email, subject, message });
    
    // Show success feedback
    const submitBtn = contactForm.querySelector('.contact-submit-btn');
    const originalText = submitBtn.querySelector('.btn-text').textContent;
    submitBtn.querySelector('.btn-text').textContent = 'Message Sent!';
    submitBtn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
    
    // Reset form
    contactForm.reset();
    
    // Reset button after 3 seconds
    setTimeout(() => {
      submitBtn.querySelector('.btn-text').textContent = originalText;
      submitBtn.style.background = 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)';
    }, 3000);
  });
}

// Newsletter Form Submission
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('newsletterEmail').value;
    
    // Simulate newsletter subscription
    console.log('Newsletter Subscription:', { email });
    
    // Show success feedback
    const submitBtn = newsletterForm.querySelector('.newsletter-submit-btn');
    const originalHTML = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span>Subscribed!</span>';
    submitBtn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
    
    // Reset form
    newsletterForm.reset();
    
    // Reset button after 3 seconds
    setTimeout(() => {
      submitBtn.innerHTML = originalHTML;
      submitBtn.style.background = 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)';
    }, 3000);
  });
}

// Back to Top Button Functionality
const backToTopBtn = document.getElementById('backToTop');
if (backToTopBtn) {
  window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });
  
  backToTopBtn.addEventListener('click', function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// Form Input Animation Enhancement
const formInputs = document.querySelectorAll('.form-input, .form-textarea');
formInputs.forEach(input => {
  input.addEventListener('focus', function() {
    this.parentElement.classList.add('focused');
  });
  
  input.addEventListener('blur', function() {
    this.parentElement.classList.remove('focused');
  });
});

// Social Links Hover Effect
const socialLinks = document.querySelectorAll('.social-link');
socialLinks.forEach(link => {
  link.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-3px) rotate(5deg)';
  });
  
  link.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0) rotate(0)';
  });
});

// Footer Links Animation on Scroll
const footerObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const links = entry.target.querySelectorAll('.footer-link');
      links.forEach((link, index) => {
        setTimeout(() => {
          link.style.opacity = '1';
          link.style.transform = 'translateX(0)';
        }, index * 50);
      });
    }
  });
}, { threshold: 0.1 });

const footerLinksSection = document.querySelector('.footer-links-section');
if (footerLinksSection) {
  const allFooterLinks = footerLinksSection.querySelectorAll('.footer-link');
  allFooterLinks.forEach(link => {
    link.style.opacity = '0';
    link.style.transform = 'translateX(-20px)';
    link.style.transition = 'all 0.4s ease';
  });
  footerObserver.observe(footerLinksSection);
}

// Newsletter Input Focus Effect
const newsletterInput = document.getElementById('newsletterEmail');
if (newsletterInput) {
  newsletterInput.addEventListener('focus', function() {
    this.parentElement.style.transform = 'scale(1.02)';
  });
  
  newsletterInput.addEventListener('blur', function() {
    this.parentElement.style.transform = 'scale(1)';
  });
}

// ________________Register as Driver________________

 // ============================================
// DRIVER REGISTRATION DIALOG
// ============================================


document.addEventListener('DOMContentLoaded', () => {

const driverRegisterLink = document.getElementById('registerDriverLink');
const driverDialog = document.getElementById('driverDialog');
const driverCloseBtn = document.getElementById('closeDialog');
const driverCancelBtn = document.getElementById('cancelBtn');
const driverForm = document.getElementById('driverForm');

if (driverRegisterLink && driverDialog) {
  // Open dialog
  driverRegisterLink.addEventListener('click', (e) => {
    e.preventDefault();
    driverDialog.classList.add('active');
    document.body.style.overflow = 'hidden';
  });

  // Close dialog function
  function closeDriverDialog() {
    driverDialog.classList.remove('active');
    document.body.style.overflow = '';
    if (driverForm) driverForm.reset();
  }

  // Close on X button
  if (driverCloseBtn) {
    driverCloseBtn.addEventListener('click', closeDriverDialog);
  }

  // Close on Cancel button
  if (driverCancelBtn) {
    driverCancelBtn.addEventListener('click', closeDriverDialog);
  }

  // Close on overlay click
  driverDialog.addEventListener('click', (e) => {
    if (e.target === driverDialog) {
      closeDriverDialog();
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && driverDialog.classList.contains('active')) {
      closeDriverDialog();
    }
  });

  // Handle form submission
  if (driverForm) {
    driverForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const formData = new FormData(driverForm);
      const data = Object.fromEntries(formData);
      
      console.log('Driver Registration Data:', data);
      
      alert('Thank you for registering! We will review your application and contact you soon.');
      
      closeDriverDialog();
    });
  }
}
});

// FAQ Accordion functionality
document.addEventListener('DOMContentLoaded', function() {
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all items
      faqItems.forEach(i => i.classList.remove('active'));
      
      // Open clicked item if it wasn't active
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // Search functionality
  const searchInput = document.getElementById('faqSearch');
  
  searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    
    faqItems.forEach(item => {
      const question = item.querySelector('.faq-question h3').textContent.toLowerCase();
      const answer = item.querySelector('.faq-answer-content').textContent.toLowerCase();
      
      if (question.includes(searchTerm) || answer.includes(searchTerm)) {
        item.style.display = 'block';
      } else {
        item.style.display = 'none';
      }
    });
    
    // Hide category titles if no items visible
    document.querySelectorAll('.faq-category').forEach(category => {
      const visibleItems = Array.from(category.querySelectorAll('.faq-item')).filter(item => item.style.display !== 'none');
      category.style.display = visibleItems.length > 0 ? 'block' : 'none';
    });
  });
});
