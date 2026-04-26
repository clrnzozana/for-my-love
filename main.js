const PIN = "0427"; 
const HEART_SVG = `<svg viewBox="0 0 100 100" fill="currentColor"><path d="M 50 30 A 25 25 0 0 1 100 30 C 100 60, 75 80, 50 95 C 25 80, 0 60, 0 30 A 25 25 0 0 1 50 30 Z"/></svg>`;
function unlock() {
    const input = document.getElementById('pin').value;
    if(input === PIN) {
        // 1. Animate shackle up
        document.getElementById('shackle').classList.add('shackle-open');
        
        // 2. Short delay then pop heart, then fade
        setTimeout(() => {
            // Pop the heart out for a satisfying finish
            document.querySelector('.heart-lock-container').classList.add('heart-pop-out');
            
            setTimeout(() => {
                document.getElementById('lock-screen').classList.add('lock-fade');
                
                setTimeout(() => {
                    document.getElementById('lock-screen').classList.add('hidden');
                    document.getElementById('greeting-screen').classList.remove('hidden');
                    document.getElementById('greeting-svg-big').classList.add('pop-in');
                    startConfetti();
                }, 800);
            }, 500); // Wait for heart-pop-out to finish
        }, 900);
    } else {
        document.getElementById('error-overlay').classList.add('show');
        document.getElementById('pin').value = ''; // clear for next try
    }
}

function closeError() {
    document.getElementById('error-overlay').classList.remove('show');
    document.getElementById('pin').focus();
}

function showFinalSurprise(e) {
    e.stopPropagation(); // Prevent letter click events
    document.getElementById('final-overlay').classList.add('show');
}

function closeFinalSurprise() {
    document.getElementById('final-overlay').classList.remove('show');
}

function showEnvelope() {
    document.getElementById('greeting-screen').classList.add('hidden');
    document.getElementById('surprise-area').classList.remove('hidden');
    showBreathingHearts();
}

let envelopeState = 0; // 0 = closed, 1 = open envelope, 2 = open paper

function handleTap(event) {
    if (envelopeState === 0) {
        // Open envelope flap, paper rises
        document.getElementById('envelope').classList.add('env-open');
        document.getElementById('click-hint').innerText = "(Tap the paper to unfold)";
        envelopeState = 1;
    } else if (envelopeState === 1) {
        // Expand and unfold over the screen seamlessly
        document.getElementById('paperBody').classList.add('paper-unfolded');
        document.getElementById('click-hint').classList.add('hidden');
        envelopeState = 2;
    }
}


function startConfetti() {
    const colors = ['#ff718d', '#fdff6a', '#7afcff', '#ff9ff3', '#ba68c8'];
    for(let i=0; i<60; i++) {
        setTimeout(() => {
            const c = document.createElement('div');
            c.className = 'confetti';
            c.style.left = Math.random() * 100 + 'vw';
            c.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            c.style.width = (Math.random() * 8 + 5) + 'px';
            c.style.height = (Math.random() * 15 + 10) + 'px';
            c.style.animationDelay = (Math.random() * 2) + 's';
            document.body.appendChild(c);
            setTimeout(() => c.remove(), 5000);
        }, i * 40);
    }
}

let heartCells = Array.from({length: 20}, (_, i) => i);
let currentHeartCell = 0;

function showBreathingHearts() {
    // Shuffle cells initially
    heartCells.sort(() => Math.random() - 0.5);
    
    // Initial batch
    for(let i=0; i<10; i++) {
        setTimeout(createOneHeart, i * 100);
    }
    
    // Faster popping over time (every 800ms)
    setInterval(createOneHeart, 800); 
}

function createOneHeart() {
    const h = document.createElement('div');
    h.className = 'breathing-heart pulse-steady';
    h.innerHTML = HEART_SVG;
    
    // Use grid-based placement to avoid "clumping" (dikit-dikit)
    const cell = heartCells[currentHeartCell];
    currentHeartCell = (currentHeartCell + 1) % heartCells.length;
    
    const row = Math.floor(cell / 4); // 5 rows
    const col = cell % 4; // 4 columns
    
    const left = (col * 25) + (Math.random() * 15);
    const top = (row * 20) + (Math.random() * 15);
    
    h.style.left = left + 'vw';
    h.style.top = top + 'vh';
    
    const size = (Math.random() * 15 + 35) + 'px'; // Slightly smaller to avoid overlap
    h.style.width = size;
    h.style.height = size;
    const rot = (Math.random() * 60 - 30);
    h.style.setProperty('--rot', `${rot}deg`);
    
    // Assign a random pastel red/pink color
    const pastelReds = ['#ff9999', '#ffb3b3', '#ffc2c2', '#ff8a8a', '#ff99a8', '#fca5a5'];
    h.style.color = pastelReds[Math.floor(Math.random() * pastelReds.length)];
    
    document.body.appendChild(h);

    // Clean up to keep the "popping" fresh
    setTimeout(() => {
        h.style.transition = 'opacity 1.5s, transform 1.5s';
        h.style.opacity = '0';
        h.style.transform = `scale(0) rotate(${rot}deg)`;
        setTimeout(() => h.remove(), 1500);
    }, 6000);
}
