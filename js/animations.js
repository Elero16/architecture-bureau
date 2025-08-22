// Анимации при скролле
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Анимация для карточек проектов
document.querySelectorAll('.project-card').forEach((card, index) => {
    card.style.opacity = 0;
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    card.style.transitionDelay = `${index * 0.1}s`;
    observer.observe(card);
});

// Анимация для членов команды
document.querySelectorAll('.team-member').forEach((member, index) => {
    member.style.opacity = 0;
    member.style.transform = 'translateY(30px)';
    member.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    member.style.transitionDelay = `${index * 0.1}s`;
    observer.observe(member);
});

// Анимация для контактных элементов
document.querySelectorAll('.contact-item').forEach((item, index) => {
    item.style.opacity = 0;
    item.style.transform = 'translateX(-30px)';
    item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    item.style.transitionDelay = `${index * 0.1}s`;
    observer.observe(item);
});

// Параллакс-эффект для видео
window.addEventListener('scroll', () => {
    const scrollPosition = window.pageYOffset;
    const video = document.querySelector('.video-background');
    if (video) {
        video.style.transform = `translateY(${scrollPosition * 0.5}px)`;
    }
});

// Анимация героя при загрузке
window.addEventListener('load', () => {
    const heroTitle = document.querySelector('.hero h1');
    const heroText = document.querySelector('.hero p');
    
    if (heroTitle) {
        heroTitle.style.opacity = 0;
        heroTitle.style.transform = 'translateY(30px)';
        heroTitle.style.transition = 'opacity 1s ease, transform 1s ease';
        
        setTimeout(() => {
            heroTitle.style.opacity = 1;
            heroTitle.style.transform = 'translateY(0)';
        }, 300);
    }
    
    if (heroText) {
        heroText.style.opacity = 0;
        heroText.style.transform = 'translateY(30px)';
        heroText.style.transition = 'opacity 1s ease, transform 1s ease';
        heroText.style.transitionDelay = '0.3s';
        
        setTimeout(() => {
            heroText.style.opacity = 1;
            heroText.style.transform = 'translateY(0)';
        }, 600);
    }
});