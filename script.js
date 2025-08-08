// Main page JavaScript for birthday website

document.addEventListener('DOMContentLoaded', function() {
    // Initialize confetti system
    const confettiContainer = document.getElementById('confetti-container');
    const celebrateBtn = document.getElementById('celebrateBtn');
    const birthdayCake = document.getElementById('birthdayCake');
    
    // Confetti colors
    const confettiColors = ['#ff6b6b', '#4ecdc4', '#ffe66d', '#ff6b9d', '#a8e6cf', '#ffa8cc'];
    
    // Create confetti piece
    function createConfetti() {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = confettiColors[Math.floor(Math.random() * confettiColors.length)];
        confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
        confetti.style.animationDelay = Math.random() * 2 + 's';
        
        // Random shapes
        if (Math.random() > 0.5) {
            confetti.style.borderRadius = '50%';
        }
        
        confettiContainer.appendChild(confetti);
        
        // Remove confetti after animation
        setTimeout(() => {
            if (confetti.parentNode) {
                confetti.parentNode.removeChild(confetti);
            }
        }, 5000);
    }
    
    // Start confetti celebration
    function startConfetti() {
        // Create multiple confetti pieces
        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                createConfetti();
            }, i * 100);
        }
        
        // Add celebration sound effect (visual feedback)
        celebrateBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            celebrateBtn.style.transform = 'scale(1)';
        }, 150);
        
        // Change button text temporarily
        const originalText = celebrateBtn.innerHTML;
        celebrateBtn.innerHTML = '🎊 Celebrating! 🎊';
        setTimeout(() => {
            celebrateBtn.innerHTML = originalText;
        }, 3000);
    }
    
    // Celebration button click event
    celebrateBtn.addEventListener('click', function() {
        startConfetti();
        
        // Add extra cake animation
        birthdayCake.style.animation = 'none';
        setTimeout(() => {
            birthdayCake.style.animation = 'cake-celebration 2s ease-in-out';
        }, 10);
    });
    
    // Birthday cake click event
    birthdayCake.addEventListener('click', function() {
        // Create sparkle effect around cake
        createSparkleEffect(this);
        
        // Add bounce animation
        this.style.animation = 'none';
        setTimeout(() => {
            this.style.animation = 'cake-bounce 1s ease-in-out';
        }, 10);
    });
    
    // Create sparkle effect
    function createSparkleEffect(element) {
        const rect = element.getBoundingClientRect();
        const sparkles = ['✨', '⭐', '💫', '🌟'];
        
        for (let i = 0; i < 8; i++) {
            const sparkle = document.createElement('div');
            sparkle.innerHTML = sparkles[Math.floor(Math.random() * sparkles.length)];
            sparkle.style.position = 'fixed';
            sparkle.style.left = (rect.left + Math.random() * rect.width) + 'px';
            sparkle.style.top = (rect.top + Math.random() * rect.height) + 'px';
            sparkle.style.fontSize = '1.5rem';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.zIndex = '1000';
            sparkle.style.animation = 'sparkle-burst 1.5s ease-out forwards';
            
            document.body.appendChild(sparkle);
            
            setTimeout(() => {
                if (sparkle.parentNode) {
                    sparkle.parentNode.removeChild(sparkle);
                }
            }, 1500);
        }
    }
    
    // Add dynamic CSS animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes cake-celebration {
            0% { transform: scale(1) rotate(0deg); }
            25% { transform: scale(1.1) rotate(5deg); }
            50% { transform: scale(1.2) rotate(-5deg); }
            75% { transform: scale(1.1) rotate(3deg); }
            100% { transform: scale(1) rotate(0deg); }
        }
        
        @keyframes cake-bounce {
            0% { transform: translateY(0); }
            50% { transform: translateY(-20px); }
            100% { transform: translateY(0); }
        }
        
        @keyframes sparkle-burst {
            0% {
                opacity: 1;
                transform: scale(0) translateY(0);
            }
            50% {
                opacity: 1;
                transform: scale(1) translateY(-30px);
            }
            100% {
                opacity: 0;
                transform: scale(0.5) translateY(-60px);
            }
        }
    `;
    document.head.appendChild(style);
    
    // Automatic confetti on page load (delayed)
    setTimeout(() => {
        startConfetti();
    }, 2000);
    
    // Interactive balloon hover effects
    const balloons = document.querySelectorAll('.balloon');
    balloons.forEach(balloon => {
        balloon.addEventListener('mouseenter', function() {
            this.style.animation = 'balloon-pop 0.5s ease-in-out';
            setTimeout(() => {
                this.style.animation = 'float 6s ease-in-out infinite';
            }, 500);
        });
    });
    
    // Add balloon pop animation
    const balloonStyle = document.createElement('style');
    balloonStyle.textContent = `
        @keyframes balloon-pop {
            0% { transform: scale(1); }
            50% { transform: scale(1.2); }
            100% { transform: scale(1); }
        }
    `;
    document.head.appendChild(balloonStyle);
    
    // Floating hearts interaction
    const hearts = document.querySelectorAll('.heart');
    hearts.forEach(heart => {
        heart.addEventListener('click', function() {
            // Create heart burst effect
            const heartBurst = document.createElement('div');
            heartBurst.innerHTML = '💖💕💝💗';
            heartBurst.style.position = 'fixed';
            heartBurst.style.left = this.offsetLeft + 'px';
            heartBurst.style.top = this.offsetTop + 'px';
            heartBurst.style.fontSize = '2rem';
            heartBurst.style.pointerEvents = 'none';
            heartBurst.style.zIndex = '1000';
            heartBurst.style.animation = 'heart-burst 2s ease-out forwards';
            
            document.body.appendChild(heartBurst);
            
            setTimeout(() => {
                if (heartBurst.parentNode) {
                    heartBurst.parentNode.removeChild(heartBurst);
                }
            }, 2000);
        });
    });
    
    // Add heart burst animation
    const heartStyle = document.createElement('style');
    heartStyle.textContent = `
        @keyframes heart-burst {
            0% {
                opacity: 1;
                transform: scale(1);
            }
            100% {
                opacity: 0;
                transform: scale(3) rotate(360deg);
            }
        }
    `;
    document.head.appendChild(heartStyle);
    
    // Smooth scroll for navigation
    const navButton = document.querySelector('.nav-button');
    if (navButton) {
        navButton.addEventListener('click', function(e) {
            // Add click effect
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    }
    
    // Add entrance animations with stagger effect
    const animatedElements = document.querySelectorAll('.hero-section, .nav-card');
    animatedElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(50px)';
        
        setTimeout(() => {
            element.style.transition = 'all 1s ease-out';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, 500 + (index * 200));
    });
    
    // Parallax effect for background elements
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.balloon, .heart');
        
        parallaxElements.forEach((element, index) => {
            const speed = 0.5 + (index * 0.1);
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
    
    // Add random twinkling effect to background
    function addTwinkle() {
        const twinkle = document.createElement('div');
        twinkle.innerHTML = '✨';
        twinkle.style.position = 'fixed';
        twinkle.style.left = Math.random() * 100 + '%';
        twinkle.style.top = Math.random() * 100 + '%';
        twinkle.style.fontSize = '1rem';
        twinkle.style.pointerEvents = 'none';
        twinkle.style.zIndex = '1';
        twinkle.style.animation = 'twinkle-fade 3s ease-in-out forwards';
        
        document.body.appendChild(twinkle);
        
        setTimeout(() => {
            if (twinkle.parentNode) {
                twinkle.parentNode.removeChild(twinkle);
            }
        }, 3000);
    }
    
    // Add twinkle animation
    const twinkleStyle = document.createElement('style');
    twinkleStyle.textContent = `
        @keyframes twinkle-fade {
            0%, 100% { opacity: 0; transform: scale(0); }
            50% { opacity: 1; transform: scale(1); }
        }
    `;
    document.head.appendChild(twinkleStyle);
    
    // Create random twinkles
    setInterval(addTwinkle, 2000);
    
    console.log('🎉 Birthday website loaded successfully! 🎂');
});

