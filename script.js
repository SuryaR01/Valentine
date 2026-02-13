const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const invitationSection = document.getElementById('invitationSection');
const celebrationSection = document.getElementById('celebrationSection');
const bgHearts = document.getElementById('bgHearts');
const questionText = document.getElementById('questionText');
const subtitleText = document.getElementById('subtitleText');
const mainEmoji = document.getElementById('mainEmoji');
const celebrationMusic = document.getElementById('celebrationMusic');

// Floating background hearts
function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'bg-heart';
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = Math.random() * 20 + 10 + 'px';
    heart.style.animationDuration = Math.random() * 3 + 2 + 's';
    heart.style.opacity = Math.random() * 0.5;
    bgHearts.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}

setInterval(createHeart, 500);

// "No" button logic
let noCount = 0;
const messages = [
    "Are you sure? 🥺",
    "Really sure?? 💔",
    "Think again... 🌹",
    "Last chance! 😭",
    "You're breaking my heart... 💔",
    "I'll be very sad... 😔",
    "Pretty please? 🥺",
    "Okay, I'll stop asking... NOT! 😂"
];

const emojis = [
    "https://fonts.gstatic.com/s/e/notoemoji/latest/1f61b/512.png",
    "https://fonts.gstatic.com/s/e/notoemoji/latest/1f61d/512.png",
    "https://fonts.gstatic.com/s/e/notoemoji/latest/1f92a/512.png",
    "https://fonts.gstatic.com/s/e/notoemoji/latest/1f606/512.png",
    "https://fonts.gstatic.com/s/e/notoemoji/latest/1f61c/512.png"
];

const funnyMessages = [
    "Nice try! 😂",
    "Missed me! 😜",
    "Nope! 🤪",
    "Try again! 🤡",
    "Not today! 👻"
];

function moveNoButton(event) {
    // Get actual dimensions including any scaling/transforms
    const btnRect = noBtn.getBoundingClientRect();
    const btnWidth = btnRect.width;
    const btnHeight = btnRect.height;

    // Boundary constraints - ensure at least 20px padding from any edge
    const padding = 20;
    const availableWidth = window.innerWidth - btnWidth - (padding * 2);
    const availableHeight = window.innerHeight - btnHeight - (padding * 2);

    // Move it "here and there" - use a smaller range around the center to prevent it "disappearing"
    // We'll keep it within 200px of the current card container instead of the whole screen
    const maxJump = 150; 
    const randomX = (Math.random() * maxJump * 2) - maxJump;
    const randomY = (Math.random() * maxJump * 2) - maxJump;
    
    noBtn.style.position = 'relative';
    noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
    noBtn.style.zIndex = '9999'; 
    noBtn.classList.add('moving');
    
    // Update text and emoji
    if (event && event.type === 'click') {
        const randomMsg = funnyMessages[Math.floor(Math.random() * funnyMessages.length)];
        questionText.innerText = randomMsg;
        mainEmoji.src = emojis[Math.floor(Math.random() * emojis.length)];
        mainEmoji.classList.add('animate-pop');
        setTimeout(() => mainEmoji.classList.remove('animate-pop'), 600);
    } else if (noCount < messages.length) {
        questionText.innerText = messages[noCount];
        mainEmoji.src = emojis[noCount % emojis.length];
        noCount++;
    }
    
    // Make the Yes button bigger
    const currentScale = 1 + (noCount * 0.15);
    yesBtn.style.transform = `scale(${currentScale})`;
}

noBtn.addEventListener('mouseover', moveNoButton);
noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    moveNoButton(e);
});

// "Yes" button logic
yesBtn.addEventListener('click', () => {
    invitationSection.classList.add('hidden');
    celebrationSection.classList.remove('hidden');
    
    // Play YouTube Music - REMOVED per user request
    /*
    const youtubePlayer = document.getElementById('youtubePlayer');
    if (youtubePlayer) {
        youtubePlayer.src = "https://www.youtube.com/embed/UPQZ4vuvW2s?si=KGFol0cK8tpZol4A&autoplay=1";
    }
    */

    // Initial blast of hearts
    for (let i = 0; i < 50; i++) {
        setTimeout(createCelebrationHeart, i * 50);
    }
});

function createCelebrationHeart() {
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.className = 'bg-heart';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.top = '100vh';
    heart.style.fontSize = Math.random() * 30 + 20 + 'px';
    heart.style.transition = 'all 2s ease-out';
    bgHearts.appendChild(heart);
    
    setTimeout(() => {
        heart.style.transform = `translateY(-120vh) translateX(${Math.random() * 200 - 100}px) rotate(${Math.random() * 360}deg)`;
        heart.style.opacity = '0';
    }, 100);
    
    setTimeout(() => {
        heart.remove();
    }, 2000);
}

// Ensure button stays in view on resize
window.addEventListener('resize', () => {
    if (noBtn.style.position === 'fixed') {
        moveNoButton();
    }
});
