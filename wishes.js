// Wishes page JavaScript for birthday website

document.addEventListener('DOMContentLoaded', function() {
    // Initialize interactive elements
    const candles = document.querySelectorAll('.candle');
    const messageCards = document.querySelectorAll('.message-card');
    const photoPlaceholders = document.querySelectorAll('.photo-placeholder');
    
    // Candle blowing functionality
    let candlesBlown = 0;
    const totalCandles = candles.length;
    
    candles.forEach((candle, index) => {
        candle.addEventListener('click', function() {
            if (!this.classList.contains('blown-out')) {
                // Blow out the candle
                this.classList.add('blown-out');
                candlesBlown++;
                
                // Add blow effect
                createBlowEffect(this);
                
                // Check if all candles are blown out
                if (candlesBlown === totalCandles) {
                    setTimeout(() => {
                        celebrateAllCandlesBlown();
                    }, 500);
                }
                
                // Add sound effect simulation
                this.style.transform = 'scale(0.9)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 200);
            }
        });
        
        // Double-click to relight candle
        candle.addEventListener('dblclick', function() {
            if (this.classList.contains('blown-out')) {
                this.classList.remove('blown-out');
                candlesBlown--;
                
                // Add relight effect
                createRelightEffect(this);
            }
        });
    });
    
    // Create blow effect
    function createBlowEffect(candle) {
        const rect = candle.getBoundingClientRect();
        const smoke = document.createElement('div');
        smoke.innerHTML = '💨';
        smoke.style.position = 'fixed';
        smoke.style.left = rect.left + rect.width / 2 + 'px';
        smoke.style.top = rect.top - 10 + 'px';
        smoke.style.fontSize = '1.5rem';
        smoke.style.pointerEvents = 'none';
        smoke.style.zIndex = '1000';
        smoke.style.animation = 'smoke-rise 2s ease-out forwards';
        
        document.body.appendChild(smoke);
        
        setTimeout(() => {
            if (smoke.parentNode) {
                smoke.parentNode.removeChild(smoke);
            }
        }, 2000);
    }
    
    // Create relight effect
    function createRelightEffect(candle) {
        const rect = candle.getBoundingClientRect();
        const sparkle = document.createElement('div');
        sparkle.innerHTML = '✨';
        sparkle.style.position = 'fixed';
        sparkle.style.left = rect.left + rect.width / 2 + 'px';
        sparkle.style.top = rect.top - 5 + 'px';
        sparkle.style.fontSize = '1.2rem';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '1000';
        sparkle.style.animation = 'sparkle-pop 1s ease-out forwards';
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            if (sparkle.parentNode) {
                sparkle.parentNode.removeChild(sparkle);
            }
        }, 1000);
    }
    
    // Celebrate all candles blown
    function celebrateAllCandlesBlown() {
        // Create celebration message
        const celebration = document.createElement('div');
        celebration.innerHTML = '🎉 Make a wish! Your birthday dreams will come true! 🎉';
        celebration.style.position = 'fixed';
        celebration.style.top = '50%';
        celebration.style.left = '50%';
        celebration.style.transform = 'translate(-50%, -50%)';
        celebration.style.background = 'rgba(255, 255, 255, 0.95)';
        celebration.style.padding = '30px';
        celebration.style.borderRadius = '20px';
        celebration.style.fontSize = '1.5rem';
        celebration.style.fontWeight = 'bold';
        celebration.style.textAlign = 'center';
        celebration.style.color = '#ff6b9d';
        celebration.style.zIndex = '10000';
        celebration.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.3)';
        celebration.style.animation = 'celebration-popup 3s ease-in-out forwards';
        
        document.body.appendChild(celebration);
        
        // Create confetti burst
        createConfettiBurst();
        
        setTimeout(() => {
            if (celebration.parentNode) {
                celebration.parentNode.removeChild(celebration);
            }
        }, 3000);
    }
    
    // Create confetti burst
    function createConfettiBurst() {
        const colors = ['#ff6b6b', '#4ecdc4', '#ffe66d', '#ff6b9d', '#a8e6cf'];
        
        for (let i = 0; i < 30; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.style.position = 'fixed';
                confetti.style.left = '50%';
                confetti.style.top = '50%';
                confetti.style.width = '10px';
                confetti.style.height = '10px';
                confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
                confetti.style.pointerEvents = 'none';
                confetti.style.zIndex = '9999';
                
                const angle = (Math.PI * 2 * i) / 30;
                const velocity = 200 + Math.random() * 100;
                const vx = Math.cos(angle) * velocity;
                const vy = Math.sin(angle) * velocity;
                
                confetti.style.animation = `confetti-burst 2s ease-out forwards`;
                confetti.style.setProperty('--vx', vx + 'px');
                confetti.style.setProperty('--vy', vy + 'px');
                
                document.body.appendChild(confetti);
                
                setTimeout(() => {
                    if (confetti.parentNode) {
                        confetti.parentNode.removeChild(confetti);
                    }
                }, 2000);
            }, i * 50);
        }
    }
    
    // Message card interactions
    messageCards.forEach((card, index) => {
        card.addEventListener('click', function() {
            if (!this.classList.contains('revealed')) {
                this.classList.add('revealed');
                
                // Add reveal animation
                this.style.transform = 'scale(1.05)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 300);
                
                // Create sparkle effect
                createMessageSparkle(this);
                
                // Add hidden message
                const hiddenMessage = getHiddenMessage(index);
                const hiddenDiv = document.createElement('div');
                hiddenDiv.className = 'hidden-message';
                hiddenDiv.innerHTML = hiddenMessage;
                hiddenDiv.style.marginTop = '15px';
                hiddenDiv.style.padding = '15px';
                hiddenDiv.style.background = 'rgba(255, 255, 255, 0.1)';
                hiddenDiv.style.borderRadius = '10px';
                hiddenDiv.style.fontSize = '0.9rem';
                hiddenDiv.style.fontStyle = 'italic';
                hiddenDiv.style.animation = 'fadeInUp 0.5s ease-out';
                
                this.appendChild(hiddenDiv);
            }
        });
    });
    
    // Get hidden messages
    function getHiddenMessage(index) {
        const messages = [
            "🎈 Remember when we used to dream about the future? Look how far you've come! Every challenge you've faced has made you stronger and more beautiful. Keep shining! ✨",
            "🌟 Your laugh is contagious, your heart is pure gold, and your spirit is unbreakable. Thank you for being the amazing person you are. The world is brighter with you in it! 🌈",
            "💝 From childhood adventures to grown-up dreams, you've always been my inspiration. Here's to many more years of sisterly love, inside jokes, and unforgettable memories! 🥳"
        ];
        return messages[index] || "💖 You are loved more than words can express! 💖";
    }
    
    // Create message sparkle effect
    function createMessageSparkle(element) {
        const rect = element.getBoundingClientRect();
        const sparkles = ['✨', '⭐', '💫', '🌟'];
        
        for (let i = 0; i < 6; i++) {
            const sparkle = document.createElement('div');
            sparkle.innerHTML = sparkles[Math.floor(Math.random() * sparkles.length)];
            sparkle.style.position = 'fixed';
            sparkle.style.left = (rect.left + Math.random() * rect.width) + 'px';
            sparkle.style.top = (rect.top + Math.random() * rect.height) + 'px';
            sparkle.style.fontSize = '1.2rem';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.zIndex = '1000';
            sparkle.style.animation = 'message-sparkle 1.5s ease-out forwards';
            
            document.body.appendChild(sparkle);
            
            setTimeout(() => {
                if (sparkle.parentNode) {
                    sparkle.parentNode.removeChild(sparkle);
                }
            }, 1500);
        }
    }
    
    // Photo gallery interactions
    photoPlaceholders.forEach((photo, index) => {
        photo.addEventListener('click', function() {
            // Add photo click effect
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
            
            // Show photo message
            showPhotoMessage(index);
        });
        
        // Hover effect
        photo.addEventListener('mouseenter', function() {
            this.style.filter = 'brightness(1.1)';
        });
        
        photo.addEventListener('mouseleave', function() {
            this.style.filter = 'brightness(1)';
        });
    });
    
    // Show photo message
    function showPhotoMessage(index) {
        const messages = [
            "📷 This space is waiting for your favorite memory together! Upload a special photo to make it complete. 💕",
            "🌸 Perfect spot for a beautiful moment you've shared. Every picture tells a story of love and friendship! 📸",
            "🎊 Celebration memories belong here! Add a photo from a special day you'll never forget. 🥳",
            "💕 Sisterly love captured forever. This frame is ready for your most precious moment together! 👭"
        ];
        
        const message = messages[index] || "💖 Add your special memory here! 💖";
        
        // Create temporary message
        const messageDiv = document.createElement('div');
        messageDiv.innerHTML = message;
        messageDiv.style.position = 'fixed';
        messageDiv.style.top = '50%';
        messageDiv.style.left = '50%';
        messageDiv.style.transform = 'translate(-50%, -50%)';
        messageDiv.style.background = 'rgba(255, 255, 255, 0.95)';
        messageDiv.style.padding = '20px';
        messageDiv.style.borderRadius = '15px';
        messageDiv.style.fontSize = '1.1rem';
        messageDiv.style.textAlign = 'center';
        messageDiv.style.color = '#333';
        messageDiv.style.zIndex = '10000';
        messageDiv.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.2)';
        messageDiv.style.animation = 'photo-message 2.5s ease-in-out forwards';
        messageDiv.style.maxWidth = '300px';
        
        document.body.appendChild(messageDiv);
        
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.parentNode.removeChild(messageDiv);
            }
        }, 2500);
    }
    
    // Birthday countdown functionality
    function updateCountdown() {
        const now = new Date().getTime();
        const currentYear = new Date().getFullYear();
        let nextBirthday = new Date(currentYear + 1, 0, 1).getTime(); // January 1st next year as placeholder
        
        // You can customize this date - for demo purposes using New Year
        // const nextBirthday = new Date(currentYear + 1, 2, 15).getTime(); // March 15th next year
        
        const distance = nextBirthday - now;
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        // Update countdown display
        const daysElement = document.getElementById('days');
        const hoursElement = document.getElementById('hours');
        const minutesElement = document.getElementById('minutes');
        const secondsElement = document.getElementById('seconds');
        
        if (daysElement) daysElement.textContent = days.toString().padStart(3, '0');
        if (hoursElement) hoursElement.textContent = hours.toString().padStart(2, '0');
        if (minutesElement) minutesElement.textContent = minutes.toString().padStart(2, '0');
        if (secondsElement) secondsElement.textContent = seconds.toString().padStart(2, '0');
        
        // Add pulse effect to seconds
        if (secondsElement) {
            secondsElement.style.animation = 'none';
            setTimeout(() => {
                secondsElement.style.animation = 'countdown-pulse 1s ease-in-out';
            }, 10);
        }
    }
    
    // Update countdown every second
    updateCountdown();
    setInterval(updateCountdown, 1000);
    
    // Add all CSS animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes smoke-rise {
            0% {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
            100% {
                opacity: 0;
                transform: translateY(-50px) scale(1.5);
            }
        }
        
        @keyframes sparkle-pop {
            0% {
                opacity: 0;
                transform: scale(0);
            }
            50% {
                opacity: 1;
                transform: scale(1.2);
            }
            100% {
                opacity: 0;
                transform: scale(0.8);
            }
        }
        
        @keyframes celebration-popup {
            0% {
                opacity: 0;
                transform: translate(-50%, -50%) scale(0.5);
            }
            20% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1.1);
            }
            30% {
                transform: translate(-50%, -50%) scale(1);
            }
            90% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1);
            }
            100% {
                opacity: 0;
                transform: translate(-50%, -50%) scale(0.8);
            }
        }
        
        @keyframes confetti-burst {
            0% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1);
            }
            100% {
                opacity: 0;
                transform: translate(calc(-50% + var(--vx)), calc(-50% + var(--vy))) scale(0.5);
            }
        }
        
        @keyframes message-sparkle {
            0% {
                opacity: 0;
                transform: scale(0) rotate(0deg);
            }
            50% {
                opacity: 1;
                transform: scale(1.2) rotate(180deg);
            }
            100% {
                opacity: 0;
                transform: scale(0.5) rotate(360deg);
            }
        }
        
        @keyframes photo-message {
            0% {
                opacity: 0;
                transform: translate(-50%, -50%) scale(0.8);
            }
            15% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1);
            }
            85% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1);
            }
            100% {
                opacity: 0;
                transform: translate(-50%, -50%) scale(0.8);
            }
        }
        
        @keyframes countdown-pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
        }
        
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
    
    // Add entrance animations
    const animatedElements = document.querySelectorAll('.wishes-header, .interactive-cake-section, .message-card, .photo-gallery, .countdown-section');
    animatedElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            element.style.transition = 'all 0.8s ease-out';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, 300 + (index * 150));
    });
    
    // Add instruction tooltip for candles
    const cakeInstruction = document.querySelector('.cake-instruction');
    if (cakeInstruction) {
        setTimeout(() => {
            cakeInstruction.style.animation = 'pulse 2s ease-in-out infinite';
        }, 3000);
    }
    
    // Add pulse animation
    const pulseStyle = document.createElement('style');
    pulseStyle.textContent = `
        @keyframes pulse {
            0%, 100% { opacity: 0.8; }
            50% { opacity: 1; }
        }
    `;
    document.head.appendChild(pulseStyle);
    
    console.log('🎂 Birthday wishes page loaded successfully! 🕯️');
});

