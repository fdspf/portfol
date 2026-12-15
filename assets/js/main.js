// Скрипты портфолио: навигация, подсветка раздела и анимация.
document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav__link');

    // Плавная прокрутка по внутренним ссылкам.
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (event) => {
            const targetId = anchor.getAttribute('href');
            if (!targetId || targetId === '#') return;

            const targetElement = document.getElementById(targetId.slice(1));
            if (!targetElement) return;

            event.preventDefault();
            window.scrollTo({
                top: targetElement.getBoundingClientRect().top + window.scrollY - 100,
                behavior: 'smooth'
            });

            navLinks.forEach(link => link.classList.toggle('active-link', link === anchor));
        });
    });

    // Подсветка ссылки на раздел, который находится в области просмотра.
    const sections = document.querySelectorAll('main section[id]');
    if (sections.length && navLinks.length) {
        const updateActiveLink = () => {
            let currentId = sections[0].id;
            sections.forEach(section => {
                if (section.getBoundingClientRect().top <= 160) currentId = section.id;
            });
            navLinks.forEach(link => {
                link.classList.toggle('active-link', link.getAttribute('href') === `#${currentId}`);
            });
        };
        window.addEventListener('scroll', updateActiveLink, { passive: true });
        updateActiveLink();
    }

    // Анимация появления — с проверкой поддержки IntersectionObserver.
    const animatedElements = document.querySelectorAll(
        '.home__data, .home__images, .about__container, .project__card, .education__card, .award__card, .timeline__item, .contact__container'
    );
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries, instance) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                    instance.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
        animatedElements.forEach(element => observer.observe(element));
    } else {
        animatedElements.forEach(element => element.classList.add('fade-in'));
    }

    const homeData = document.querySelector('.home__data');
    const homeImages = document.querySelector('.home__images');
    homeData?.classList.add('fade-in');
    homeImages?.classList.add('slide-up');

    console.log('Портфолио загружено!');
});
