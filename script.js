// Track candles
var candlesLit = 5;

// Flower emojis for confetti
var flowers = ['🌸', '🌺', '🌷', '💮', '💐', '🌼', '🪻', '🪷', '💜'];

// Wait for page to load
document.addEventListener('DOMContentLoaded', function() {
    setupCandles();
});

// Setup click events for candles
function setupCandles() {
    var candles = document.querySelectorAll('.candle');
    
    for (var i = 0; i < candles.length; i++) {
        candles[i].addEventListener('click', handleCandleClick);
    }
    
    var flames = document.querySelectorAll('.flame');
    
    for (var j = 0; j < flames.length; j++) {
        flames[j].addEventListener('click', handleFlameClick);
    }
}

// Handle candle click
function handleCandleClick(e) {
    var candle = e.currentTarget;
    var flame = candle.querySelector('.flame');
    
    if (flame) {
        blowOutFlame(flame);
    }
}

// Handle flame click
function handleFlameClick(e) {
    e.stopPropagation();
    var flame = e.currentTarget;
    blowOutFlame(flame);
}

// Blow out a flame
function blowOutFlame(flame) {
    if (!flame.classList.contains('blown')) {
        flame.classList.add('blown');
        candlesLit = candlesLit - 1;
        
        // Update message
        var instruction = document.getElementById('instruction');
        
        if (candlesLit > 0) {
            instruction.textContent = '🌸 ' + candlesLit + ' candle' + (candlesLit > 1 ? 's' : '') + ' left!';
        } else {
            instruction.textContent = '💜 You did it! Make a wish! 💜';
            allCandlesOut();
        }
    }
}

// All candles blown out
function allCandlesOut() {
    // Start flower confetti
    launchFlowerConfetti();
    
    // Switch to card page after delay
    setTimeout(function() {
        document.getElementById('cakePage').classList.remove('active');
        document.getElementById('cardPage').classList.add('active');
        
        // More flowers on card page
        setTimeout(launchFlowerConfetti, 500);
    }, 2500);
}

// Create flower confetti
function launchFlowerConfetti() {
    var container = document.getElementById('confettiContainer');
    
    for (var i = 0; i < 50; i++) {
        (function(index) {
            setTimeout(function() {
                var flower = document.createElement('div');
                flower.className = 'flower-confetti';
                
                // Random flower emoji
                var randomFlower = flowers[Math.floor(Math.random() * flowers.length)];
                flower.textContent = randomFlower;
                
                // Random position
                flower.style.left = Math.random() * 100 + 'vw';
                
                // Random size
                var size = Math.random() * 14 + 14;
                flower.style.fontSize = size + 'px';
                
                // Random animation duration
                var duration = Math.random() * 3 + 3;
                flower.style.animationDuration = duration + 's';
                
                // Random sway direction
                var swayRandom = Math.random();
                if (swayRandom < 0.33) {
                    flower.classList.add('sway-left');
                } else if (swayRandom < 0.66) {
                    flower.classList.add('sway-right');
                }
                
                // Random delay
                flower.style.animationDelay = (Math.random() * 0.5) + 's';
                
                container.appendChild(flower);
                
                // Remove after animation
                setTimeout(function() {
                    if (flower.parentNode) {
                        flower.remove();
                    }
                }, (duration + 1) * 1000);
            }, index * 60);
        })(i);
    }
}