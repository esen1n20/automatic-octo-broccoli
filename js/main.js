// ===========================
// PLATINOVSKAYA - MAIN JAVASCRIPT
// Mobile Menu & Interactive Features
// ===========================

document.addEventListener('DOMContentLoaded', function() {
    // ===========================
    // MOBILE MENU TOGGLE
    // ===========================
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileNav = document.querySelector('.mobile-nav');
    
    if (mobileMenuToggle && mobileNav) {
        mobileMenuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            mobileNav.classList.toggle('active');
            
            // Prevent body scroll when menu is open
            if (mobileNav.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
    }
    
    // ===========================
    // MOBILE DROPDOWN
    // ===========================
    const mobileDropdownTriggers = document.querySelectorAll('.mobile-dropdown-trigger');
    
    mobileDropdownTriggers.forEach(trigger => {
        trigger.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            const dropdownContent = this.nextElementSibling;
            
            // Toggle aria-expanded
            this.setAttribute('aria-expanded', !isExpanded);
            
            // Toggle dropdown content
            if (dropdownContent && dropdownContent.classList.contains('mobile-dropdown-content')) {
                dropdownContent.classList.toggle('active');
            }
        });
    });
    
    // ===========================
    // CLOSE MOBILE MENU ON LINK CLICK
    // ===========================
    const mobileNavLinks = document.querySelectorAll('.mobile-nav a');
    
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (mobileMenuToggle && mobileNav) {
                mobileMenuToggle.classList.remove('active');
                mobileNav.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });
    
    // ===========================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ===========================
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if href is just "#"
            if (href === '#') {
                e.preventDefault();
                return;
            }
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ===========================
    // SCROLL HEADER SHADOW
    // ===========================
    const header = document.querySelector('.header');
    
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.12)';
            } else {
                header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
            }
        });
    }
    
    // ===========================
    // LAZY LOADING IMAGES
    // ===========================
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.src;
                    observer.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => imageObserver.observe(img));
    }
    
    // ===========================
    // COURSE PARAMETER FROM URL (for payment page)
    // ===========================
    const urlParams = new URLSearchParams(window.location.search);
    const courseParam = urlParams.get('course');
    
    if (courseParam && document.body.classList.contains('payment-page')) {
        // You can use this to highlight which course is being purchased
        console.log('Purchasing course:', courseParam);
    }
    
    // ===========================
    // FADE IN ANIMATION ON SCROLL
    // ===========================
    const fadeElements = document.querySelectorAll('.fade-in');
    
    if (fadeElements.length > 0) {
        const fadeObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, {
            threshold: 0.1
        });
        
        fadeElements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            fadeObserver.observe(element);
        });
    }
});

// ===========================
// CLOSE MOBILE MENU ON RESIZE
// ===========================
window.addEventListener('resize', function() {
    if (window.innerWidth >= 1024) {
        const mobileNav = document.querySelector('.mobile-nav');
        const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
        
        if (mobileNav && mobileMenuToggle) {
            mobileNav.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
});

// ===========================
// ДОПОЛНИТЕЛЬНЫЙ ФУНКЦИОНАЛ ДЛЯ СТРАНИЦ КУРСОВ
// FAQ аккордеон, формы, плавная прокрутка
// ===========================

document.addEventListener('DOMContentLoaded', function() {
    
    // ===========================
    // FAQ АККОРДЕОН
    // ===========================
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const faqItem = this.parentElement;
            const isActive = faqItem.classList.contains('active');
            
            // Закрыть все остальные FAQ
            document.querySelectorAll('.faq-item-accordion.active').forEach(item => {
                if (item !== faqItem) {
                    item.classList.remove('active');
                }
            });
            
            // Переключить текущий FAQ
            faqItem.classList.toggle('active');
        });
    });
    
    // ===========================
    // ОБРАБОТКА ФОРМЫ ЗАКАЗА
    // ===========================
    const orderForm = document.querySelector('.course-order-form');
    
    if (orderForm) {
        orderForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Получаем данные формы
            const formData = new FormData(this);
            const name = formData.get('name');
            const phone = formData.get('phone');
            const email = formData.get('email');
            const message = formData.get('message');
            
            // Формируем сообщение для Telegram
            const courseName = document.querySelector('.idealbody-title, .lightstart-title, .antioffice-title, .yagoditsypress-title, .smoothiedetox-title, .consultation-title, .personaltrainings-title, .nutrition-title')?.textContent || 'Курс';
            
            const telegramMessage = `🎯 Новая заявка на курс "${courseName}"

👤 Имя: ${name}
📱 Телефон: ${phone}
📧 Email: ${email}
${message ? `💬 Сообщение: ${message}` : ''}`;
            
            // Показываем сообщение об успешной отправке
            alert('Спасибо за заявку! Мы свяжемся с вами в ближайшее время.');
            
            // Очищаем форму
            this.reset();
            
            // В реальном проекте здесь был бы AJAX запрос к серверу
            // или редирект на Telegram
            console.log('Отправка данных:', telegramMessage);
        });
    }
    
    // ===========================
    // ПЛАВНАЯ ПРОКРУТКА К ФОРМЕ
    // ===========================
    const ctaButtons = document.querySelectorAll('a[href="#order-form"]');
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const orderForm = document.getElementById('order-form');
            
            if (orderForm) {
                const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
                const targetPosition = orderForm.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Фокус на первом поле формы
                setTimeout(() => {
                    const firstInput = orderForm.querySelector('input');
                    if (firstInput) {
                        firstInput.focus();
                    }
                }, 500);
            }
        });
    });
    
    // ===========================
    // АНИМАЦИЯ ПРИ ПРОКРУТКЕ
    // ===========================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Наблюдаем за секциями
    const sections = document.querySelectorAll('.course-audience, .course-program, .course-results, .course-faq, .related-courses, .related-cases, .related-blog');
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
    
    // ===========================
    // ВАЛИДАЦИЯ ТЕЛЕФОНА
    // ===========================
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    
    phoneInputs.forEach(input => {
        input.addEventListener('input', function(e) {
            // Удаляем все символы, кроме цифр и +
            let value = e.target.value.replace(/[^\d+]/g, '');
            
            // Форматируем номер телефона
            if (value.length > 0 && value[0] !== '+') {
                value = '+' + value;
            }
            
            e.target.value = value;
        });
    });
    
    // ===========================
    // КНОПКА "НАВЕРХ"
    // ===========================
    const scrollTopButton = document.createElement('button');
    scrollTopButton.className = 'scroll-top-button';
    scrollTopButton.innerHTML = '↑';
    scrollTopButton.setAttribute('aria-label', 'Наверх');
    document.body.appendChild(scrollTopButton);
    
    // Показываем кнопку при прокрутке
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 500) {
            scrollTopButton.classList.add('visible');
        } else {
            scrollTopButton.classList.remove('visible');
        }
    });
    
    // Прокрутка наверх по клику
    scrollTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // ===========================
    // ОТСЛЕЖИВАНИЕ ПРОГРЕССА ЧТЕНИЯ
    // ===========================
    const progressBar = document.createElement('div');
    progressBar.className = 'reading-progress';
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', function() {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight - windowHeight;
        const scrolled = window.pageYOffset;
        const progress = (scrolled / documentHeight) * 100;
        
        progressBar.style.width = progress + '%';
    });
    
    // ===========================
    // КОПИРОВАНИЕ В БУФЕР ОБМЕНА (для ссылок на курс)
    // ===========================
    const shareButtons = document.querySelectorAll('.share-button');
    
    shareButtons.forEach(button => {
        button.addEventListener('click', function() {
            const url = window.location.href;
            
            if (navigator.clipboard) {
                navigator.clipboard.writeText(url).then(() => {
                    // Показываем уведомление
                    showNotification('Ссылка скопирована!');
                });
            }
        });
    });
    
    // ===========================
    // УВЕДОМЛЕНИЯ
    // ===========================
    function showNotification(message, duration = 3000) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, duration);
    }
    
    // ===========================
    // LAZY LOADING ДЛЯ ИЗОБРАЖЕНИЙ
    // ===========================
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    
                    observer.unobserve(img);
                }
            });
        });
        
        const lazyImages = document.querySelectorAll('img[data-src]');
        lazyImages.forEach(img => imageObserver.observe(img));
    }
});

// ===========================
// ЭКСПОРТ ДЛЯ ВОЗМОЖНОГО ИСПОЛЬЗОВАНИЯ
// ===========================
window.CoursePageUtils = {
    showNotification: function(message, duration) {
        // Функция доступна глобально
    }
};