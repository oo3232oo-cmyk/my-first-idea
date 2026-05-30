document.addEventListener('DOMContentLoaded', () => {
    const cursorGlow = document.getElementById('cursor-glow');
    const mainCard = document.getElementById('main-card');
    const exploreBtn = document.getElementById('explore-btn');
    const mainTitle = document.querySelector('.main-title');

    // 1. Mouse Tracking Glow Effect
    document.addEventListener('mousemove', (e) => {
        cursorGlow.style.opacity = '1';
        cursorGlow.style.left = `${e.clientX}px`;
        cursorGlow.style.top = `${e.clientY}px`;
        
        // Slightly rotate card based on cursor position for a 3D parallax effect
        if (mainCard) {
            const cardRect = mainCard.getBoundingClientRect();
            const cardCenterX = cardRect.left + cardRect.width / 2;
            const cardCenterY = cardRect.top + cardRect.height / 2;
            
            // Calculate delta
            const deltaX = (e.clientX - cardCenterX) / (window.innerWidth / 2);
            const deltaY = (e.clientY - cardCenterY) / (window.innerHeight / 2);
            
            // Limit the rotation angle (max 8 degrees)
            const rotateX = -deltaY * 8;
            const rotateY = deltaX * 8;
            
            mainCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        }
    });

    document.addEventListener('mouseleave', () => {
        cursorGlow.style.opacity = '0';
        if (mainCard) {
            mainCard.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
        }
    });

    // Reset card tilt when cursor leaves the card specifically
    mainCard.addEventListener('mouseleave', () => {
        mainCard.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });

    // 2. Click Sparkle Particle Effect
    const createSparkle = (x, y) => {
        const colors = ['#0052ff', '#00d2ff', '#00f3ff', '#ffffff', '#7000ff'];
        const numParticles = 12;

        for (let i = 0; i < numParticles; i++) {
            const sparkle = document.createElement('div');
            sparkle.classList.add('sparkle');
            document.body.appendChild(sparkle);

            // Random size, angle, and distance
            const size = Math.random() * 8 + 4;
            const angle = Math.random() * Math.PI * 2;
            const distance = Math.random() * 80 + 30;
            const destX = Math.cos(angle) * distance;
            const destY = Math.sin(angle) * distance;
            const color = colors[Math.floor(Math.random() * colors.length)];

            sparkle.style.width = `${size}px`;
            sparkle.style.height = `${size}px`;
            sparkle.style.background = color;
            sparkle.style.boxShadow = `0 0 10px ${color}, 0 0 20px ${color}`;
            sparkle.style.left = `${x}px`;
            sparkle.style.top = `${y}px`;

            // Animate using Web Animations API
            const animation = sparkle.animate([
                {
                    transform: 'translate(-50%, -50%) scale(0)',
                    opacity: 1
                },
                {
                    transform: `translate(calc(-50% + ${destX}px), calc(-50% + ${destY}px)) scale(1.2)`,
                    opacity: 0
                }
            ], {
                duration: 800 + Math.random() * 400,
                easing: 'cubic-bezier(0.1, 0.8, 0.3, 1)'
            });

            animation.onfinish = () => sparkle.remove();
        }
    };

    // Sparkle trigger on clicking the card or title
    mainCard.addEventListener('click', (e) => {
        // Prevent trigger if clicking on the button
        if (e.target.closest('#explore-btn')) return;
        createSparkle(e.clientX, e.clientY);
    });

    // 3. Action Button Interactivity
    exploreBtn.addEventListener('click', (e) => {
        // Sparkle burst
        const btnRect = exploreBtn.getBoundingClientRect();
        const centerX = btnRect.left + btnRect.width / 2;
        const centerY = btnRect.top + btnRect.height / 2;
        createSparkle(centerX, centerY);

        // Smooth transition effect showing the idea details
        const badge = document.querySelector('.badge');
        const subtitle = document.querySelector('.subtitle');
        
        // Dynamic quote switch
        const quotes = [
            "첫걸음을 내딛는 순간, 모든 가능성이 열립니다.",
            "아이디어는 행동으로 옮겨질 때 비로소 혁신이 됩니다.",
            "가장 뛰어난 아이디어는 단순함에서 시작됩니다.",
            "상상할 수 있는 모든 것은 현실이 될 수 있습니다.",
            "세상을 바꾸는 변화는 작은 아이디어 하나로 시작됩니다."
        ];

        // Animate out, change text, animate in
        subtitle.style.transition = 'all 0.5s ease';
        subtitle.style.opacity = '0';
        subtitle.style.transform = 'translateY(-10px)';

        setTimeout(() => {
            const currentQuote = subtitle.textContent;
            let nextQuote = quotes[Math.floor(Math.random() * quotes.length)];
            
            // Ensure we get a different quote
            while (nextQuote === currentQuote) {
                nextQuote = quotes[Math.floor(Math.random() * quotes.length)];
            }
            
            subtitle.textContent = nextQuote;
            subtitle.style.opacity = '1';
            subtitle.style.transform = 'translateY(0)';
            
            // Randomize badge style/text
            const badges = ["CREATIVITY", "INNOVATION", "IMAGINATION", "START UP", "INSPIRATION"];
            badge.style.opacity = '0';
            setTimeout(() => {
                badge.textContent = badges[Math.floor(Math.random() * badges.length)];
                badge.style.opacity = '1';
            }, 200);
        }, 500);
    });
});
