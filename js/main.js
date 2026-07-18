document.addEventListener('DOMContentLoaded', function () {

    // nav link highlight
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

    navLinks.forEach(function (link) {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });

    // live clock
    const datetimeElement = document.getElementById('live-datetime');

    function updateDateTime() {
        if (!datetimeElement) return;

        var now = new Date();
        var options = {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
        };

        datetimeElement.textContent = now.toLocaleDateString('en-US', options);
    }

    updateDateTime();
    setInterval(updateDateTime, 1000);

    // scroll to top
    const scrollTopBtn = document.querySelector('.scroll-top');

    function handleScrollTopVisibility() {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    }

    if (scrollTopBtn) {
        window.addEventListener('scroll', handleScrollTopVisibility);

        scrollTopBtn.addEventListener('click', function () {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // fade in animation
    const fadeElements = document.querySelectorAll('.fade-in');

    function handleFadeIn() {
        fadeElements.forEach(function (el) {
            var rect = el.getBoundingClientRect();
            var windowHeight = window.innerHeight;

            if (rect.top < windowHeight - 80) {
                el.classList.add('visible');
            }
        });
    }

    window.addEventListener('scroll', handleFadeIn);
    handleFadeIn();

    // skill bar animation
    const skillBars = document.querySelectorAll('.skill-bar .progress-bar');

    function animateSkillBars() {
        skillBars.forEach(function (bar) {
            var rect = bar.getBoundingClientRect();
            var windowHeight = window.innerHeight;

            if (rect.top < windowHeight - 50) {
                var width = bar.getAttribute('data-width');
                if (width) {
                    bar.style.width = width;
                }
            }
        });
    }

    window.addEventListener('scroll', animateSkillBars);
    animateSkillBars();

    // form validation
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            var isValid = true;

            var errorElements = document.querySelectorAll('.form-error');
            errorElements.forEach(function (el) {
                el.style.display = 'none';
                el.textContent = '';
            });

            var nameField = document.getElementById('contactName');
            if (nameField && nameField.value.trim() === '') {
                showFieldError('nameError', 'Please enter your name.');
                isValid = false;
            } else if (nameField && nameField.value.trim().length < 2) {
                showFieldError('nameError', 'Name must be at least 2 characters.');
                isValid = false;
            }

            var emailField = document.getElementById('contactEmail');
            var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (emailField && emailField.value.trim() === '') {
                showFieldError('emailError', 'Please enter your email address.');
                isValid = false;
            } else if (emailField && !emailRegex.test(emailField.value.trim())) {
                showFieldError('emailError', 'Please enter a valid email address.');
                isValid = false;
            }

            var phoneField = document.getElementById('contactPhone');
            var phoneRegex = /^[\+]?[0-9\s\-\(\)]{7,15}$/;
            if (phoneField && phoneField.value.trim() === '') {
                showFieldError('phoneError', 'Please enter your phone number.');
                isValid = false;
            } else if (phoneField && phoneField.value.trim() !== '' && !phoneRegex.test(phoneField.value.trim())) {
                showFieldError('phoneError', 'Please enter a valid phone number.');
                isValid = false;
            }

            var addressField = document.getElementById('contactAddress');
            if (addressField && addressField.value.trim() === '') {
                showFieldError('addressError', 'Please enter your address.');
                isValid = false;
            }

            var messageField = document.getElementById('contactMessage');
            if (messageField && messageField.value.trim() === '') {
                showFieldError('messageError', 'Please enter your message.');
                isValid = false;
            } else if (messageField && messageField.value.trim().length < 10) {
                showFieldError('messageError', 'Message must be at least 10 characters.');
                isValid = false;
            }

            if (isValid) {
                var successAlert = document.getElementById('formSuccess');
                if (successAlert) {
                    successAlert.style.display = 'block';
                    contactForm.reset();

                    setTimeout(function () {
                        successAlert.style.display = 'none';
                    }, 5000);
                }
            }
        });
    }

    function showFieldError(elementId, message) {
        var errorEl = document.getElementById(elementId);
        if (errorEl) {
            errorEl.textContent = message;
            errorEl.style.display = 'block';
        }
    }

    // smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            var targetId = this.getAttribute('href');
            if (targetId !== '#') {
                var target = document.querySelector(targetId);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // close mobile navbar on link click
    const navbarCollapse = document.querySelector('.navbar-collapse');
    const navbarToggler = document.querySelector('.navbar-toggler');

    document.querySelectorAll('.navbar-nav .nav-link').forEach(function (link) {
        link.addEventListener('click', function () {
            if (navbarCollapse.classList.contains('show')) {
                navbarToggler.click();
            }
        });
    });

    // counter animation
    const counters = document.querySelectorAll('.counter');

    function animateCounter(counter) {
        var target = parseInt(counter.getAttribute('data-target'), 10);
        var current = 0;
        var increment = Math.ceil(target / 60);
        var duration = 2000;
        var stepTime = duration / (target / increment);

        var timer = setInterval(function () {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            counter.textContent = current;
        }, stepTime);
    }

    function handleCounters() {
        counters.forEach(function (counter) {
            var rect = counter.getBoundingClientRect();
            if (rect.top < window.innerHeight - 50 && !counter.classList.contains('counted')) {
                counter.classList.add('counted');
                animateCounter(counter);
            }
        });
    }

    if (counters.length > 0) {
        window.addEventListener('scroll', handleCounters);
        handleCounters();
    }

});
