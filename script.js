/* ===== ORAVELLE — JavaScript ===== */

(function () {
    'use strict';

    // --- Loading Screen ---
    const loader = document.getElementById('loader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hidden');
            document.body.style.overflow = '';
        }, 1800);
    });
    document.body.style.overflow = 'hidden';

    // --- Navbar Scroll ---
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    function handleNavbarScroll() {
        const currentScroll = window.pageYOffset;
        if (currentScroll > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        lastScroll = currentScroll;
    }

    // --- Mobile Nav Toggle ---
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('open');
        document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('open');
            document.body.style.overflow = '';
        });
    });

    // --- Smooth Scroll for Anchor Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = navbar.offsetHeight;
                const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    // --- Parallax Hero ---
    const heroParallax = document.querySelector('.hero-parallax');

    function handleParallax() {
        if (!heroParallax) return;
        const scrollY = window.pageYOffset;
        const heroHeight = document.querySelector('.hero').offsetHeight;
        if (scrollY <= heroHeight) {
            const translate = scrollY * 0.35;
            heroParallax.style.transform = `translate3d(0, ${translate}px, 0)`;
        }
    }

    // --- Scroll Reveal ---
    const revealElements = document.querySelectorAll('.reveal');

    function isInViewport(el, threshold = 0.15) {
        const rect = el.getBoundingClientRect();
        const windowHeight = window.innerHeight || document.documentElement.clientHeight;
        return rect.top <= windowHeight * (1 - threshold);
    }

    function handleReveal() {
        revealElements.forEach((el, index) => {
            if (isInViewport(el) && !el.classList.contains('visible')) {
                setTimeout(() => {
                    el.classList.add('visible');
                }, index * 60);
            }
        });
    }

    // --- Stagger perfume cards ---
    const perfumeCards = document.querySelectorAll('.perfume-card.reveal');

    function handlePerfumeReveal() {
        perfumeCards.forEach((card, i) => {
            if (isInViewport(card) && !card.classList.contains('visible')) {
                setTimeout(() => {
                    card.classList.add('visible');
                }, i * 150);
            }
        });
    }

    // --- Testimonials Carousel ---
    const slides = document.querySelectorAll('.testimonial-slide');
    const dotsContainer = document.getElementById('carousel-dots');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    let currentSlide = 0;
    let autoplayInterval;

    // Create dots
    slides.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.classList.add('carousel-dot');
        dot.setAttribute('aria-label', `Testimonial ${i + 1}`);
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.carousel-dot');

    function goToSlide(index) {
        const prev = currentSlide;
        slides[prev].classList.remove('active');
        slides[prev].classList.add('exit-left');
        dots[prev].classList.remove('active');

        setTimeout(() => {
            slides[prev].classList.remove('exit-left');
        }, 600);

        currentSlide = index;
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');

        resetAutoplay();
    }

    function nextSlide() {
        goToSlide((currentSlide + 1) % slides.length);
    }

    function prevSlide() {
        goToSlide((currentSlide - 1 + slides.length) % slides.length);
    }

    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);

    function resetAutoplay() {
        clearInterval(autoplayInterval);
        autoplayInterval = setInterval(nextSlide, 5000);
    }
    resetAutoplay();

    // --- Newsletter Form ---
    const form = document.getElementById('newsletter-form');
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        const email = document.getElementById('newsletter-email');
        const btn = document.getElementById('newsletter-submit');

        btn.textContent = 'Welcome';
        btn.style.background = 'rgba(201, 169, 110, 0.3)';

        setTimeout(() => {
            email.value = '';
            btn.textContent = 'Subscribe';
            btn.style.background = '';
        }, 2500);
    });

    // --- Combined Scroll Handler (throttled) ---
    let ticking = false;

    function onScroll() {
        if (!ticking) {
            requestAnimationFrame(() => {
                handleNavbarScroll();
                handleParallax();
                handleReveal();
                handlePerfumeReveal();
                ticking = false;
            });
            ticking = true;
        }
    }

    window.addEventListener('scroll', onScroll, { passive: true });

    // Initial check
    handleReveal();
    handlePerfumeReveal();

    // --- Floating Elements (subtle motion on hero) ---
    const heroContent = document.querySelector('.hero-content');
    let mouseX = 0, mouseY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    function floatAnimation() {
        if (heroContent && window.pageYOffset < window.innerHeight) {
            heroContent.style.transform = `translate(${mouseX * -5}px, ${mouseY * -5}px)`;
        }
        requestAnimationFrame(floatAnimation);
    }
    floatAnimation();

    // --- Active nav link on scroll ---
    const sections = document.querySelectorAll('.section, .hero');
    const navLinks = document.querySelectorAll('.nav-link');

    function updateActiveNav() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 200;
            if (window.pageYOffset >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.style.color = '';
            if (link.getAttribute('href') === `#${current}`) {
                link.style.color = 'var(--gold)';
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav, { passive: true });

})();
