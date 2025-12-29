document.addEventListener('DOMContentLoaded', () => {
    createStars();
    createMagicSparkles();

    document.addEventListener('mousemove', (e) => {
        const wrapper = document.querySelector('.fan-wrapper');
        const x = (window.innerWidth / 2 - e.pageX) / 40;
        const y = (window.innerHeight / 2 - e.pageY) / 40;

        wrapper.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
    });

    const berries = document.querySelectorAll('.berry');
    const wishes = [
        "Internship 🎓", "New Home 🏠", "World Tour ✈️", "True Love ❤️",
        "Big Money 💰", "Dream Job 💼", "Good Health 🍏", "High GPA 📚",
        "Erasmus 🌍", "New Car 🚗", "Inner Peace 🧘", "Best Friends 👯",
        "concert Tickets 🎫", "Promotion 📈", "Cat/Dog 🐾", "Fast WiFi 🚀",
        "Good Sleep 😴", "Clear Skin ✨", "Lottery Win 🎰", "Confidence 😎",
        "Creativity 🎨", "Adventure 🗺️", "Strength 💪", "Harmony ☯️"
    ];

    berries.forEach(berry => {
        berry.style.cursor = 'pointer';
        berry.addEventListener('click', (e) => {
            e.stopPropagation();


            berry.style.transform = 'scale(1.5)';
            berry.style.filter = 'brightness(2)';
            setTimeout(() => berry.style.transform = 'scale(1)', 200);
            setTimeout(() => berry.style.filter = '', 200);

            const existingPaper = document.querySelector('.fortune-paper');
            if (existingPaper) {
                existingPaper.remove();
            }

            const wish = wishes[Math.floor(Math.random() * wishes.length)];

            const paper = document.createElement('div');
            paper.classList.add('fortune-paper');
            paper.innerText = wish;

            const rect = berry.getBoundingClientRect();
            paper.style.left = (rect.left - 85) + 'px';
            paper.style.top = (rect.top - 100) + 'px';

            document.body.appendChild(paper);

            paper.addEventListener('click', (e) => {
                e.stopPropagation();
                paper.remove();
            });
        });
    });

    const fanWrapper = document.querySelector('.fan-wrapper');
    fanWrapper.addEventListener('click', () => {
        fanWrapper.style.animation = 'none';
        fanWrapper.offsetHeight;
        fanWrapper.style.animation = 'shake 0.5s ease-in-out';
        setTimeout(() => fanWrapper.style.animation = '', 500);
    });
});

function createStars() {
    const snowContainer = document.querySelector('.snow-container');
    const starCount = 50;

    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.classList.add('star');

        star.style.left = Math.random() * 100 + 'vw';
        star.style.top = Math.random() * 100 + 'vh';
        star.style.width = Math.random() * 3 + 'px';
        star.style.height = star.style.width;

        star.style.animationDuration = (Math.random() * 2 + 1) + 's';

        snowContainer.appendChild(star);
    }
}

function createMagicSparkles() {
    const snowContainer = document.querySelector('.snow-container');

    setInterval(() => {
        const sparkle = document.createElement('div');
        sparkle.style.position = 'absolute';
        sparkle.style.color = '#fff';
        sparkle.innerHTML = '✦';
        sparkle.style.zIndex = '2';
        sparkle.style.pointerEvents = 'none';

        sparkle.style.left = Math.random() * 100 + 'vw';
        sparkle.style.top = Math.random() * 100 + 'vh';
        sparkle.style.fontSize = (Math.random() * 15 + 5) + 'px';
        sparkle.style.opacity = '0';

        sparkle.animate([
            { opacity: 0, transform: 'scale(0) rotate(0deg)' },
            { opacity: 1, transform: 'scale(1) rotate(90deg)', offset: 0.5 },
            { opacity: 0, transform: 'scale(0) rotate(180deg)' }
        ], {
            duration: 2000,
            easing: 'ease-in-out'
        });

        snowContainer.appendChild(sparkle);

        setTimeout(() => {
            sparkle.remove();
        }, 2000);
    }, 600);
}

const styleSheet = document.createElement("style");
styleSheet.innerText = `
@keyframes shake {
    0% { transform: rotate(0deg); }
    25% { transform: rotate(2deg); }
    50% { transform: rotate(0deg); }
    75% { transform: rotate(-2deg); }
    100% { transform: rotate(0deg); }
}`;
document.head.appendChild(styleSheet);
