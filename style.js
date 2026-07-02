/* ==================== CRITICAL: Hide Loading Screen ==================== */
(function() {
    const hideLoader = () => {
        const loader = document.querySelector('.page-loader');
        if (loader) {
            loader.style.display = 'none';
            loader.style.opacity = '0';
            loader.style.visibility = 'hidden';
        }
    };
    hideLoader();
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', hideLoader);
    }
    window.addEventListener('load', hideLoader);
    setTimeout(hideLoader, 500);
})();

/* ==================== Progress Bar ==================== */
window.addEventListener('scroll', () => {
  const progressBar = document.querySelector('.progress-bar');
  if (progressBar) {
    const winScroll = document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    progressBar.style.width = scrolled + '%';
  }
});

/* ==================== Back to Top Button ==================== */
document.addEventListener('DOMContentLoaded', function() {
    const backToTop = document.createElement('button');
    backToTop.innerHTML = '↑';
    backToTop.className = 'back-to-top';
    backToTop.setAttribute('aria-label', 'العودة للأعلى');
    document.body.appendChild(backToTop);

    window.addEventListener('scroll', () => {
      if (window.pageYOffset > 300) {
        backToTop.classList.add('show');
      } else {
        backToTop.classList.remove('show');
      }
    });

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});

/* ==================== Smooth Scroll ==================== */
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if(target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
});

/* ==================== Cookie Consent ==================== */
function acceptCookies() {
  localStorage.setItem('cookiesAccepted', 'true');
  const banner = document.getElementById('cookieBanner');
  if (banner) banner.classList.remove('show');
}

function declineCookies() {
  localStorage.setItem('cookiesAccepted', 'false');
  const banner = document.getElementById('cookieBanner');
  if (banner) banner.classList.remove('show');
}

window.addEventListener('load', function() {
  if(!localStorage.getItem('cookiesAccepted')) {
    setTimeout(function() {
      const banner = document.getElementById('cookieBanner');
      if (banner) banner.classList.add('show');
    }, 2000);
  }
});

/* ==================== Counter Animation - ULTIMATE VERSION ==================== */
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const startTime = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function for smooth animation
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const current = Math.floor(easeOutQuart * target);
        
        element.textContent = current;
        
        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            element.textContent = target;
        }
    }
    
    requestAnimationFrame(update);
}

// Method 1: Intersection Observer
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            entry.target.classList.add('counted');
            animateCounter(entry.target);
        }
    });
}, { threshold: 0.3 });

// Method 2: Direct start after delay
function startCounters() {
    const counters = document.querySelectorAll('.counter');
    console.log('🔢 Starting counters:', counters.length);
    
    counters.forEach(counter => {
        if (!counter.classList.contains('counted')) {
            counter.classList.add('counted');
            animateCounter(counter);
        }
    });
}

// Initialize counters
document.addEventListener('DOMContentLoaded', () => {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => counterObserver.observe(counter));
    
    // Fallback: start after 1 second
    setTimeout(startCounters, 1000);
});

// Method 3: Force start after 3 seconds
setTimeout(() => {
    const counters = document.querySelectorAll('.counter:not(.counted)');
    if (counters.length > 0) {
        console.log('⚠️ Fallback: Starting', counters.length, 'counters');
        counters.forEach(counter => {
            counter.classList.add('counted');
            counter.textContent = counter.getAttribute('data-target');
        });
    }
}, 3000);

/* ==================== Navbar Scroll Effect ==================== */
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
});

/* ==================== Animate on Scroll ==================== */
const scrollObserverOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, scrollObserverOptions);

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.value-card, .service-card, .why-card, .stat-item, .info-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        scrollObserver.observe(el);
    });
});

/* ==================== Form Submission ==================== */
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitBtn = this.querySelector('.submit-btn');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'جاري الإرسال...';
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';
            
            setTimeout(() => {
                alert('✅ شكراً لتواصلك معنا!\nتم إرسال رسالتك بنجاح.\nسنرد عليك في أقرب وقت ممكن.');
                
                this.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
                
                submitBtn.style.background = 'linear-gradient(135deg, #00cc66, #00ff88)';
                setTimeout(() => {
                    submitBtn.style.background = 'linear-gradient(135deg, #0066ff, #00ccff)';
                }, 2000);
            }, 1500);
        });
    }
});

/* ==================== Service Cards Hover ==================== */
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.service-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.zIndex = '10';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.zIndex = '1';
        });
    });
});

/* ==================== CTA Button ==================== */
document.addEventListener('DOMContentLoaded', () => {
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', () => {
            const contactSection = document.querySelector('#contact');
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
});

/* ==================== Parallax Effect ==================== */
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            const hero = document.querySelector('.hero-content');
            const scrolled = window.pageYOffset;
            if (hero && scrolled < window.innerHeight) {
                hero.style.transform = `translateY(${scrolled * 0.3}px)`;
                hero.style.opacity = 1 - (scrolled / window.innerHeight) * 0.5;
            }
            ticking = false;
        });
        ticking = true;
    }
});

/* ==================== Typewriter Effect ==================== */
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        const heroTitle = document.querySelector('.hero-content h2');
        if (heroTitle) {
            const text = heroTitle.textContent;
            heroTitle.textContent = '';
            heroTitle.style.borderRight = '2px solid #00ccff';
            let i = 0;
            
            const typeWriter = () => {
                if (i < text.length) {
                    heroTitle.textContent += text.charAt(i);
                    i++;
                    setTimeout(typeWriter, 80);
                } else {
                    heroTitle.style.borderRight = 'none';
                }
            };
            
            typeWriter();
        }
    }, 1000);
});

/* ==================== Stars Animation ==================== */
function createStars() {
    const hero = document.querySelector('.hero');
    if (!hero || hero.querySelector('.star')) return;
    
    for (let i = 0; i < 100; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.cssText = `
            position: absolute;
            width: ${Math.random() * 3}px;
            height: ${Math.random() * 3}px;
            background: white;
            border-radius: 50%;
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            animation: twinkle ${Math.random() * 5 + 3}s infinite;
            opacity: ${Math.random()};
            box-shadow: 0 0 ${Math.random() * 10}px rgba(255, 255, 255, 0.5);
            pointer-events: none;
            z-index: 1;
        `;
        hero.appendChild(star);
    }
}

const starStyle = document.createElement('style');
starStyle.textContent = `
    @keyframes twinkle {
        0%, 100% { opacity: 0; transform: scale(1); }
        50% { opacity: 1; transform: scale(1.2); }
    }
`;
document.head.appendChild(starStyle);

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(createStars, 500);
});

/* ==================== Mobile Menu ==================== */
document.addEventListener('DOMContentLoaded', () => {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuToggle && navLinks) {
        mobileMenuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileMenuToggle.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
        });
        
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileMenuToggle.textContent = '☰';
            });
        });
    }
});

/* ==================== 3D Tilt Effect ==================== */
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.value-card, .why-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    });
});

/* ==================== Lazy Loading Images ==================== */
document.addEventListener('DOMContentLoaded', () => {
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => imageObserver.observe(img));
    }
});

/* ==================== Console Messages ==================== */
console.log('%c🚀 AFAQ HOLDINGS', 'color: #00ccff; font-size: 28px; font-weight: bold; text-shadow: 0 0 10px rgba(0,204,255,0.5);');
console.log('%c✨ Website developed with ❤️', 'color: #fff; font-size: 16px;');
console.log('%c📧 Contact: afaqal_nukhba@outlook.com', 'color: #00ccff; font-size: 14px;');
console.log('%c⚡ Powered by Modern Web Technologies', 'color: #00ff88; font-size: 12px;');

/* ==================== Performance Monitoring ==================== */
window.addEventListener('load', () => {
    const loadTime = performance.now();
    console.log(`%c⏱️ Page loaded in ${Math.round(loadTime)}ms`, 'color: #00ccff; font-size: 12px; font-weight: bold;');
    
    // Log counter status
    setTimeout(() => {
        const counters = document.querySelectorAll('.counter');
        const counted = document.querySelectorAll('.counter.counted');
        console.log(`%c📊 Counters: ${counted.length}/${counters.length} animated`, 'color: #00ff88; font-size: 12px;');
    }, 4000);
});

/* ==================== Error Handling ==================== */
window.addEventListener('error', (e) => {
    console.error('❌ Error:', e.message);
});

/* ==================== Accessibility Enhancements ==================== */
document.addEventListener('DOMContentLoaded', () => {
    // Add keyboard navigation
    document.querySelectorAll('a, button').forEach(el => {
        el.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.target.click();
            }
        });
    });
});