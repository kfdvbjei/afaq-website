// ============================================
// Smooth Scrolling للروابط الداخلية
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// تغيير خلفية Navbar عند السكرول
// ============================================
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(0, 0, 0, 0.95)';
        navbar.style.boxShadow = '0 5px 20px rgba(0, 204, 255, 0.3)';
    } else {
        navbar.style.background = 'rgba(0, 0, 0, 0.5)';
        navbar.style.boxShadow = 'none';
    }
});

// ============================================
// Animate on Scroll (AOS) - تأثيرات الظهور
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// تطبيق التأثير على العناصر
document.querySelectorAll('.value-card, .service-card, .why-card, .stat-item, .info-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(50px)';
    el.style.transition = 'all 0.6s ease-out';
    observer.observe(el);
});

// ============================================
// Counter Animation للإحصائيات
// ============================================
const animateCounter = (element, target) => {
    let current = 0;
    const increment = target / 100;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, 20);
};

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = entry.target;
            const value = parseInt(target.textContent);
            animateCounter(target, value);
            statsObserver.unobserve(target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-item h3').forEach(stat => {
    statsObserver.observe(stat);
});

// ============================================
// Form Submission - إرسال النموذج
// ============================================
document.getElementById('contactForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const message = document.getElementById('message').value;
    
    // عرض رسالة تحميل
    const submitBtn = this.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'جاري الإرسال...';
    submitBtn.disabled = true;
    
    try {
        // إرسال البيانات للباك إند
        const response = await fetch('http://localhost:5000/api/contact', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name: name,
                email: email,
                phone: phone,
                message: message
            })
        });

        const result = await response.json();

        if (response.ok) {
            // رسالة نجاح
            alert('✅ شكراً لتواصلك معنا!\nتم إرسال رسالتك بنجاح.\nسنرد عليك في أقرب وقت ممكن على البريد الإلكتروني: afaqit.chairman@outlook.com');
            
            // إعادة تعيين النموذج
            this.reset();
        } else {
            alert('❌ حدث خطأ: ' + result.message);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('❌ حدث خطأ في الاتصال بالسيرفر!\nتأكد من تشغيل الباك إند على http://localhost:5000');
    } finally {
        // إعادة الزر لحالته الطبيعية
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
});

// ============================================
// Service Cards Hover Effect
// ============================================
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
        this.style.transition = 'transform 0.3s ease';
        this.style.zIndex = '10';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
        this.style.zIndex = '1';
    });
});

// ============================================
// CTA Button Click - زر ابدأ معنا الآن
// ============================================
document.querySelector('.cta-button').addEventListener('click', () => {
    document.querySelector('#contact').scrollIntoView({
        behavior: 'smooth'
    });
});

// ============================================
// Parallax Effect للـ Hero Section
// ============================================
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    const scrolled = window.pageYOffset;
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// ============================================
// تأثير الكتابة التلقائية للعنوان الرئيسي
// ============================================
const heroTitle = document.querySelector('.hero-content h2');
if (heroTitle) {
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    let i = 0;
    
    const typeWriter = () => {
        if (i < text.length) {
            heroTitle.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    };
    
    // بدء التأثير بعد تحميل الصفحة
    setTimeout(typeWriter, 500);
}

// ============================================
// تأثير النجوم المتحركة في الخلفية
// ============================================
function createStars() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    for (let i = 0; i < 50; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.cssText = `
            position: absolute;
            width: 2px;
            height: 2px;
            background: white;
            border-radius: 50%;
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            animation: twinkle ${Math.random() * 3 + 2}s infinite;
            opacity: ${Math.random()};
        `;
        hero.appendChild(star);
    }
}

// إضافة CSS للنجوم
const style = document.createElement('style');
style.textContent = `
    @keyframes twinkle {
        0%, 100% { opacity: 0; }
        50% { opacity: 1; }
    }
`;
document.head.appendChild(style);

// تشغيل تأثير النجوم
createStars();

// ============================================
// Mobile Menu Toggle (للشاشات الصغيرة)
// ============================================
const createMobileMenu = () => {
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelector('.nav-links');
    
    // إنشاء زر القائمة
    const menuBtn = document.createElement('button');
    menuBtn.className = 'mobile-menu-btn';
    menuBtn.innerHTML = '☰';
    menuBtn.style.cssText = `
        display: none;
        background: none;
        border: none;
        color: white;
        font-size: 2rem;
        cursor: pointer;
    `;
    
    navbar.insertBefore(menuBtn, navLinks);
    
    // Toggle القائمة
    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
    
    // إغلاق القائمة عند الضغط على رابط
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
};

createMobileMenu();

// ============================================
// Scroll to Top Button
// ============================================
const createScrollTopBtn = () => {
    const btn = document.createElement('button');
    btn.innerHTML = '↑';
    btn.className = 'scroll-top-btn';
    btn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #0066ff, #00ccff);
        color: white;
        border: none;
        border-radius: 50%;
        font-size: 1.5rem;
        cursor: pointer;
        opacity: 0;
        transition: opacity 0.3s, transform 0.3s;
        z-index: 1000;
        box-shadow: 0 5px 15px rgba(0, 204, 255, 0.4);
    `;
    
    document.body.appendChild(btn);
    
    // إظهار/إخفاء الزر
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            btn.style.opacity = '1';
        } else {
            btn.style.opacity = '0';
        }
    });
    
    // الانتقال للأعلى
    btn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // تأثير Hover
    btn.addEventListener('mouseenter', () => {
        btn.style.transform = 'scale(1.1)';
    });
    
    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'scale(1)';
    });
};

createScrollTopBtn();

// ============================================
// Loading Animation
// ============================================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s';
        document.body.style.opacity = '1';
    }, 100);
});

// ============================================
// تأثير الماوس على الكروت
// ============================================
document.querySelectorAll('.value-card, .why-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });
});

// ============================================
// Console Message
// ============================================
console.log('%c🚀 AFAQ HOLDINGS', 'color: #00ccff; font-size: 24px; font-weight: bold;');
console.log('%cWebsite developed with ❤️', 'color: #fff; font-size: 14px;');
console.log('%cContact: afaqit.chairman@outlook.com', 'color: #00ccff; font-size: 12px;');