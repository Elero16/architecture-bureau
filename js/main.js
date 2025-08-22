// Плавная прокрутка для навигации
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

// Hover эффекты для проектов
document.querySelectorAll('.project-card').forEach(card => {
    const img = card.querySelector('.project-img');
    const overlay = card.querySelector('.project-overlay');
    
    card.addEventListener('mouseenter', () => {
        img.style.transform = 'scale(1.1)';
        overlay.style.opacity = '1';
    });
    
    card.addEventListener('mouseleave', () => {
        img.style.transform = 'scale(1)';
        overlay.style.opacity = '0';
    });
});

// Валидация формы
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const message = contactForm.querySelector('textarea').value;
        
        if (name && email && message) {
            // Здесь можно добавить отправку формы
            alert('Спасибо за ваше сообщение! Мы свяжемся с вами в ближайшее время.');
            contactForm.reset();
        } else {
            alert('Пожалуйста, заполните все поля формы.');
        }
    });
}