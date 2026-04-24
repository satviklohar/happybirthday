// Enhanced confetti effect
function createConfetti() {
    const container = document.getElementById('confetti-container');
    const confettiCount = 80;
    const colors = [
        '#ff6b9d', '#c44569', '#764ba2', '#667eea', 
        '#f093fb', '#f5576c', '#ff6b6b', '#ffa502', 
        '#ffd93d', '#6bcf7f', '#4d96ff', '#a78bfa'
    ];

    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        
        // Random shape (some as stars)
        if (Math.random() > 0.7) {
            confetti.classList.add('star');
        }
        
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 0.8 + 's';
        confetti.style.animationDuration = (Math.random() * 3 + 3) + 's';
        confetti.style.width = (Math.random() * 8 + 8) + 'px';
        confetti.style.height = confetti.style.width;
        
        container.appendChild(confetti);

        // Remove element after animation
        setTimeout(() => {
            confetti.remove();
        }, 5000 + Math.random() * 1000);
    }
}

// Create confetti on load and periodically
window.addEventListener('load', () => {
    // Initial confetti burst
    createConfetti();
    
    // Create more confetti every 5 seconds
    setInterval(createConfetti, 5000);
});

// Smooth page load animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.6s ease-in';
        document.body.style.opacity = '1';
    }, 100);
});

// Scroll reveal animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideUp 0.8s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe sections
document.querySelectorAll('.message-section, .cake-section').forEach(section => {
    section.style.opacity = '0';
    observer.observe(section);
});
