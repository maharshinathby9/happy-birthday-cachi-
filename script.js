/* ==========================================================================
   REFINED CUTE SURPRISE WEBSITE - AUDIO & PARTICLE ENGINE (CLEAN VIBE)
   ========================================================================== */

// --- GLOBAL VARIABLES & STATE ---
let activePage = 1;
let audioCtx = null;
let soundEnabled = true;
let isAudioPlaying = false;
const bgAudio = document.getElementById('romantic-bg-audio');
const musicToggle = document.getElementById('music-toggle');

// Raw, deeply emotional Hinglish climax love letter
const loveLetterText = `Pata nahi future mein hum saath rahenge ya nahi… par itna zaroor pata hai ki meri life ka ek bohot beautiful part hamesha tu rahegi.
Maine shayad tujhe jitna feel kiya hai na, utna kisi ko kabhi nahi kar paunga. Teri aadat si ho gayi thi mujhe… tere replies, tera “hmm”, tera late reply karna, bina wajah pareshaan karna… sab kuch.

Mujhe aaj bhi yaad hai jab tu bolti thi ki “main relationship mein soch samajh ke aayi hu.” Shayad isi liye main har mushkil mein bhi rukna chahta tha. Kyuki mere liye tu kabhi timepass nahi thi… tu meri feelings ka sabse real hissa thi.

Agar kabhi tujhe laga ho ki main perfect nahi tha, to sorry. Main bas tujhe khona nahi chahta tha. Aur shayad isi darr mein kabhi kabhi zyada emotional ho gaya.

Par ek baat sach hai…
Chahe humari story ka ending jo bhi ho, main hamesha dua karunga ki tu life mein bohot khush rahe, bohot bada kare, aur kabhi khud ko akela feel na kare.

Aur agar kabhi future mein tujhe meri yaad aaye na… to bas itna yaad rakhna ki koi tha jo tujhe dil se chahta tha, bina kisi condition ke 🙂

— Maharshi`;

// --- WEB AUDIO API INTERACTIVE SYNTHESIZER ---

function initAudio() {
  if (audioCtx) return;
  try {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  } catch (e) {
    console.warn("Web Audio API not supported by browser.");
  }
}

// 1. Bubble Pop click pop (softer, warmer pop)
function playPop() {
  if (!soundEnabled) return;
  initAudio();
  if (!audioCtx) return;
  
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  
  osc.type = 'triangle';
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  
  const now = audioCtx.currentTime;
  osc.frequency.setValueAtTime(150, now);
  osc.frequency.exponentialRampToValueAtTime(550, now + 0.1);
  
  gain.gain.setValueAtTime(0.12, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
  
  osc.start(now);
  osc.stop(now + 0.11);
}

// 2. Chime Sweep (arpeggio arpeggios on page swaps - sweetened and quieted)
function playChime() {
  if (!soundEnabled) return;
  initAudio();
  if (!audioCtx) return;
  
  const now = audioCtx.currentTime;
  const frequencies = [349.23, 440.00, 523.25, 659.25, 880.00]; // F-Major Ghibli arpeggio
  
  frequencies.forEach((freq, idx) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.type = 'sine';
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    const triggerTime = now + (idx * 0.06);
    osc.frequency.setValueAtTime(freq, triggerTime);
    
    gain.gain.setValueAtTime(0.06, triggerTime);
    gain.gain.exponentialRampToValueAtTime(0.001, triggerTime + 0.25);
    
    osc.start(triggerTime);
    osc.stop(triggerTime + 0.28);
  });
}

// 3. Sad Slide Whistle
function playSadWhistle() {
  if (!soundEnabled) return;
  initAudio();
  if (!audioCtx) return;
  
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  
  osc.type = 'sine';
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  
  const now = audioCtx.currentTime;
  osc.frequency.setValueAtTime(500, now);
  osc.frequency.linearRampToValueAtTime(140, now + 0.5);
  
  gain.gain.setValueAtTime(0.2, now);
  gain.gain.linearRampToValueAtTime(0.001, now + 0.5);
  
  osc.start(now);
  osc.stop(now + 0.51);
}

// 4. Triumph Fanfare arpeggios
function playFanfare() {
  if (!soundEnabled) return;
  initAudio();
  if (!audioCtx) return;
  
  const now = audioCtx.currentTime;
  const chord = [261.63, 329.63, 392.00, 523.25]; // C-Major arpeggio
  
  chord.forEach((freq) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.type = 'triangle';
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.linearRampToValueAtTime(0.2, now + 0.15);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.85);
    
    osc.frequency.setValueAtTime(freq, now);
    
    osc.start(now);
    osc.stop(now + 0.9);
  });
}

// 5. Blow Swoosh wind on blow candles
function playSwoosh() {
  if (!soundEnabled) return;
  initAudio();
  if (!audioCtx) return;
  
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  
  osc.type = 'sine';
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  
  const now = audioCtx.currentTime;
  osc.frequency.setValueAtTime(80, now);
  osc.frequency.exponentialRampToValueAtTime(200, now + 0.15);
  osc.frequency.exponentialRampToValueAtTime(50, now + 0.3);
  
  gain.gain.setValueAtTime(0.4, now);
  gain.gain.linearRampToValueAtTime(0.01, now + 0.3);
  
  osc.start(now);
  osc.stop(now + 0.31);
}

// 6. Natural mechanical click typewriter tick (soft wood-like mechanical key tap)
function playTypewriter() {
  if (!soundEnabled) return;
  initAudio();
  if (!audioCtx) return;
  
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  
  osc.type = 'triangle';
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  
  const now = audioCtx.currentTime;
  // Slower, lower-pitched frequency variation for a warmer wood-tap sound
  const randFreq = 420 + (Math.random() * 80 - 40);
  osc.frequency.setValueAtTime(randFreq, now);
  
  gain.gain.setValueAtTime(0.015, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.02);
  
  osc.start(now);
  osc.stop(now + 0.022);
}

// 7. Polaroid camera shutter click
function playShutter() {
  if (!soundEnabled) return;
  initAudio();
  if (!audioCtx) return;
  
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  
  osc.type = 'sine';
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  
  const now = audioCtx.currentTime;
  osc.frequency.setValueAtTime(800, now);
  osc.frequency.exponentialRampToValueAtTime(100, now + 0.12);
  
  gain.gain.setValueAtTime(0.28, now);
  gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);
  
  osc.start(now);
  osc.stop(now + 0.13);
}

// --- SMOOTH FADING BACKGROUND MUSIC CONTROL ---

let fadeInterval = null;

function fadeAudio(targetVolume, duration = 1000, callback) {
  if (fadeInterval) {
    clearInterval(fadeInterval);
  }
  
  const stepTime = 50; 
  const steps = duration / stepTime;
  const currentVolume = bgAudio.volume;
  const volumeStep = (targetVolume - currentVolume) / steps;
  let currentStep = 0;
  
  fadeInterval = setInterval(() => {
    let newVolume = bgAudio.volume + volumeStep;
    if (newVolume < 0) newVolume = 0;
    if (newVolume > 1) newVolume = 1;
    bgAudio.volume = newVolume;
    currentStep++;
    
    if (currentStep >= steps) {
      bgAudio.volume = targetVolume; // Enforce exact target volume at finish
      clearInterval(fadeInterval);
      fadeInterval = null;
      if (callback) callback();
    }
  }, stepTime);
}

function toggleMusic() {
  playPop();
  initAudio();
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  
  if (isAudioPlaying) {
    fadeAudio(0.0, 1000, () => {
      bgAudio.pause();
      musicToggle.classList.remove('playing');
      isAudioPlaying = false;
      console.log("Audio manually paused.");
    });
  } else {
    bgAudio.volume = 0;
    bgAudio.play().then(() => {
      musicToggle.classList.add('playing');
      isAudioPlaying = true;
      const peakVol = activePage === 7 ? 0.3 : 0.6;
      fadeAudio(peakVol, 1200);
      console.log("Audio manually resumed via toggle button.");
    }).catch(err => {
      console.error("Failed to play audio on manual toggle:", err);
    });
  }
}

// Mobile browser gesture autoplay unlocking mechanism
const startMusicOnFirstInteraction = (e) => {
  // If the user clicked the floating music toggle directly, let toggleMusic handle it
  if (e.target.closest('#music-toggle')) {
    cleanupAutoplayListeners();
    return;
  }
  
  initAudio();
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  
  bgAudio.volume = 0;
  bgAudio.play().then(() => {
    console.log("Audio successfully unlocked on first user gesture!");
    musicToggle.classList.add('playing');
    isAudioPlaying = true;
    const peakVol = activePage === 7 ? 0.3 : 0.6;
    fadeAudio(peakVol, 1500);
    cleanupAutoplayListeners(); // Remove listeners on success
  }).catch(err => {
    console.warn("Autoplay blocked or pending buffering on first gesture. Keeping listeners active to retry.", err);
  });
};

function cleanupAutoplayListeners() {
  document.removeEventListener('click', startMusicOnFirstInteraction);
  document.removeEventListener('touchstart', startMusicOnFirstInteraction);
}

// Bind event listeners for mobile gesture unlocking
document.addEventListener('click', startMusicOnFirstInteraction);
document.addEventListener('touchstart', startMusicOnFirstInteraction);

// Bind explicit click listener for the floating toggle button
musicToggle.addEventListener('click', toggleMusic);

// Diagnostic handlers for buffering and playback errors
bgAudio.addEventListener('loadstart', () => {
  console.log("Romantic music MP3 loading started...");
});
bgAudio.addEventListener('waiting', () => {
  console.log("Romantic music MP3 is currently buffering...");
});
bgAudio.addEventListener('playing', () => {
  console.log("Romantic music MP3 is playing.");
});
bgAudio.addEventListener('error', (e) => {
  console.error("Romantic music MP3 error occurred:", bgAudio.error || e);
});

// --- SPA VIEW PORT ROTATING PAGE TRANSITIONS ---

function goToPage(pageNumber) {
  if (pageNumber === activePage) return;
  
  playChime();
  const overlay = document.getElementById('transition-overlay');
  const skyTheme = document.getElementById('sky-theme');
  const appContainer = document.getElementById('app-container');
  
  // Sweep transition cloud overlay (calmer, slower page fade transition)
  overlay.className = 'transition-cloud hold';
  
  setTimeout(() => {
    // Swap active views
    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    document.getElementById(`page-${pageNumber}`).classList.add('active');
    
    // Change Ghibli sky color states smoothly across 7 scenes
    skyTheme.className = 'sky-background';
    if (pageNumber === 1) skyTheme.classList.add('sky-sunset');
    else if (pageNumber === 2) skyTheme.classList.add('sky-game');
    else if (pageNumber === 3) skyTheme.classList.add('sky-twilight');
    else if (pageNumber === 4) skyTheme.classList.add('sky-game');
    else if (pageNumber === 5) skyTheme.classList.add('sky-scrapbook');
    else if (pageNumber === 6) {
      skyTheme.classList.add('sky-twilight');
      if (blownCandlesCount === totalCandles) {
        document.body.className = 'cake-starry-bg';
      }
    }
    else if (pageNumber === 7) skyTheme.classList.add('sky-galaxy');
    
    // Specific page triggers
    if (pageNumber === 1) {
      startIntroReveals();
    } else if (pageNumber === 6) {
      spawnBalloonsLoop();
    }
    
    // Lower volume on final letter scene (Page 7) for emotional effect
    if (isAudioPlaying) {
      const targetVol = pageNumber === 7 ? 0.3 : 0.6;
      fadeAudio(targetVol, 1500); // 1.5s smooth transition fader
    }
    
    activePage = pageNumber;
    
    overlay.className = 'transition-cloud sweep';
    
    setTimeout(() => {
      overlay.className = 'transition-cloud';
    }, 1200);
    
  }, 1200);
}

// --- PAGE 1: INTRO PAGE SEQUENCES ---

function startIntroReveals() {
  const title = document.getElementById('hbd-title');
  const tagline = document.getElementById('hbd-tagline');
  const sub = document.getElementById('hbd-sub');
  
  title.style.opacity = '1';
  
  setTimeout(() => {
    tagline.classList.add('revealed');
    playPop();
  }, 1000);
  
  setTimeout(() => {
    sub.classList.add('revealed');
    playChime();
  }, 2200);
}
// Run reveals on immediate load
setTimeout(startIntroReveals, 500);

// Teddy nose blush click
const teddyBubble = document.getElementById('teddy-bubble');
const teddySpeechQuotes = [
  "Hehe, that tickles! 🧸",
  "Warning: too much cuteness! 💖",
  "Maharshi loves you, Cachi! ❤️",
  "You are my Ghibli princess! 🌸",
  "Ooh, rosy cheeks! 🥰"
];

document.getElementById('cute-teddy').addEventListener('click', (e) => {
  playPop();
  emitHearts(e.clientX, e.clientY, 10);
  
  const quote = teddySpeechQuotes[Math.floor(Math.random() * teddySpeechQuotes.length)];
  teddyBubble.textContent = quote;
  
  const cheekL = document.getElementById('teddy-cheek-left');
  const cheekR = document.getElementById('teddy-cheek-right');
  cheekL.setAttribute('r', '12');
  cheekR.setAttribute('r', '12');
  
  setTimeout(() => {
    cheekL.setAttribute('r', '8');
    cheekR.setAttribute('r', '8');
  }, 1000);
});

// --- PAGE 2: EXPRESSIVE GAME HUB ---

let board = ['', '', '', '', '', '', '', '', ''];
let gameActive = false;
let playerTurn = true;
let babyEmotion = 'normal';

const babyGirlTaunts = {
  intro: ["Let's see if you can win, Cachi! 😜", "I'm ready! Don't hold back! 🎀", "Aha, a challenger! Let's play! ✨"],
  turnPlayer: ["Your turn! Where will you go? 👀", "Choose wisely, cutie! 🥰", "Hmm, what's your plan? 🤔"],
  turnBaby: ["Hehe, my turn now! 🎀", "Let me think... 🧠", "Watch this! ⚡"],
  playerBlocks: ["That move was illegal! 😭", "You are cheating with cuteness! 💖", "Clever move, Cachi! 🌸"],
  smug: ["Hehe, you can't beat me! 😌", "I'm getting closer to winning! 😜", "I'm too fast for you! ⚡"],
  playerWin: ["Wahhh! You're too good! You win! 🥺💖", "Aww, you know me too well! ❤️", "Okay, you win this time! 😘"],
  babyWin: ["Yay! I win! Told you! 😌🎀", "Hehe, victory is mine! 💖", "Better luck next time, sweetie! 😜"],
  draw: ["Ooh, a draw! We are a perfect match! 💖", "A tie! We're equal partners! 🥰"]
};

const babyAvatar = document.getElementById('baby-girl-avatar');
const babySpeech = document.getElementById('baby-girl-dialogue');

function updateBabyGirl(emotion, text) {
  babySpeech.textContent = text;
  
  const eyesNormal = babyAvatar.querySelector('.normal-eyes');
  const eyesSmug = babyAvatar.querySelector('.smug-eyes');
  const eyesSad = babyAvatar.querySelector('.sad-eyes');
  const eyesShocked = babyAvatar.querySelector('.shocked-eyes');
  const mouth = document.getElementById('baby-mouth');
  
  eyesNormal.classList.add('hidden');
  eyesSmug.classList.add('hidden');
  eyesSad.classList.add('hidden');
  eyesShocked.classList.add('hidden');
  
  if (emotion === 'smug') {
    eyesSmug.classList.remove('hidden');
    mouth.setAttribute('d', 'M44,62 Q50,56 56,62'); // wide smile
  } else if (emotion === 'sad') {
    eyesSad.classList.remove('hidden');
    mouth.setAttribute('d', 'M46,65 Q50,60 54,65'); // curved down
  } else if (emotion === 'shocked') {
    eyesShocked.classList.remove('hidden');
    mouth.setAttribute('d', 'M45,63 Q50,52 55,63'); // gasp circle
  } else {
    eyesNormal.classList.remove('hidden');
    mouth.setAttribute('d', 'M46,62 Q50,65 54,62'); // slight smile
  }
  
  babyEmotion = emotion;
}

function startPlayGame() {
  playPop();
  goToPage(4);
  setTimeout(resetGameBoard, 1200); // Reset board after cloud transition completes
}

function triggerSkipPlea() {
  playSadWhistle();
  goToPage(3);
}

function backToGameFromPlea() {
  playPop();
  goToPage(4);
  setTimeout(resetGameBoard, 1200);
}

// Tic Tac Toe mechanics
function resetGameBoard() {
  board = ['', '', '', '', '', '', '', '', ''];
  gameActive = true;
  playerTurn = true;
  
  document.querySelectorAll('.ttt-cell').forEach(cell => {
    cell.className = 'ttt-cell';
  });
  
  document.getElementById('game-rematch-btn').classList.add('hidden');
  document.getElementById('game-next-btn').classList.add('hidden');
  document.getElementById('game-status-announcer').textContent = "Your turn! Tap a square! 💖";
  
  const introMsg = babyGirlTaunts.intro[Math.floor(Math.random() * babyGirlTaunts.intro.length)];
  updateBabyGirl('normal', introMsg);
}

function playerMove(index) {
  if (!gameActive || !playerTurn || board[index] !== '') return;
  
  playPop();
  board[index] = 'X';
  const cell = document.querySelector(`.ttt-cell[data-index="${index}"]`);
  cell.classList.add('marked-x');
  
  if (checkWin('X')) {
    endGame('X');
    return;
  }
  
  if (checkDraw()) {
    endGame('draw');
    return;
  }
  
  playerTurn = false;
  document.getElementById('game-status-announcer').textContent = "Baby Girl is thinking... 🎀";
  
  // React immediately if player is about to win
  let nextMove = findWinningMove('X');
  if (nextMove !== -1) {
    const shockQuote = babyGirlTaunts.playerBlocks[Math.floor(Math.random() * babyGirlTaunts.playerBlocks.length)];
    updateBabyGirl('shocked', shockQuote);
  } else {
    let dialogue = babyGirlTaunts.turnBaby[Math.floor(Math.random() * babyGirlTaunts.turnBaby.length)];
    updateBabyGirl('normal', dialogue);
  }
  
  setTimeout(babyGirlMove, 950);
}

function babyGirlMove() {
  if (!gameActive) return;
  
  let targetIndex = -1;
  
  // 1. Can Baby Girl win?
  targetIndex = findWinningMove('O');
  
  // 2. Can Cachi win? Block!
  if (targetIndex === -1) {
    targetIndex = findWinningMove('X');
  }
  
  // 3. Take center if free
  if (targetIndex === -1 && board[4] === '') {
    targetIndex = 4;
  }
  
  // 4. Random selection fallback
  if (targetIndex === -1) {
    const freeCells = [];
    board.forEach((val, idx) => { if (val === '') freeCells.push(idx); });
    if (freeCells.length > 0) {
      targetIndex = freeCells[Math.floor(Math.random() * freeCells.length)];
    }
  }
  
  if (targetIndex !== -1) {
    playPop();
    board[targetIndex] = 'O';
    const cell = document.querySelector(`.ttt-cell[data-index="${targetIndex}"]`);
    cell.classList.add('marked-o');
    
    if (checkWin('O')) {
      endGame('O');
      return;
    }
    
    if (checkDraw()) {
      endGame('draw');
      return;
    }
    
    playerTurn = true;
    document.getElementById('game-status-announcer').textContent = "Your turn! 💖";
    
    // Check if close to win to react smugly
    let babyNearWin = findWinningMove('O');
    if (babyNearWin !== -1) {
      const smugQuote = babyGirlTaunts.smug[Math.floor(Math.random() * babyGirlTaunts.smug.length)];
      updateBabyGirl('smug', smugQuote);
    } else {
      const dialogue = babyGirlTaunts.turnPlayer[Math.floor(Math.random() * babyGirlTaunts.turnPlayer.length)];
      updateBabyGirl('normal', dialogue);
    }
  }
}

function findWinningMove(player) {
  const winConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];
  
  for (let condition of winConditions) {
    const [a, b, c] = condition;
    if (board[a] === player && board[b] === player && board[c] === '') return c;
    if (board[a] === player && board[c] === player && board[b] === '') return b;
    if (board[b] === player && board[c] === player && board[a] === '') return a;
  }
  return -1;
}

function checkWin(player) {
  const winConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];
  return winConditions.some(condition => {
    return condition.every(index => board[index] === player);
  });
}

function checkDraw() {
  return board.every(cell => cell !== '');
}

function endGame(outcome) {
  gameActive = false;
  
  document.getElementById('game-rematch-btn').classList.remove('hidden');
  document.getElementById('game-next-btn').classList.remove('hidden');
  
  if (outcome === 'X') {
    playFanfare();
    document.getElementById('game-status-announcer').textContent = "You Win! You know me too well ❤️";
    const taunt = babyGirlTaunts.playerWin[Math.floor(Math.random() * babyGirlTaunts.playerWin.length)];
    updateBabyGirl('sad', taunt);
    emitConfetti(canvas.width / 2, canvas.height / 2, 60);
  } else if (outcome === 'O') {
    playSadWhistle();
    document.getElementById('game-status-announcer').textContent = "Baby Girl wins! Hehe I win 😌💖";
    const taunt = babyGirlTaunts.babyWin[Math.floor(Math.random() * babyGirlTaunts.babyWin.length)];
    updateBabyGirl('smug', taunt);
  } else {
    playPop();
    document.getElementById('game-status-announcer').textContent = "It's a draw! Perfect match! 💖";
    const taunt = babyGirlTaunts.draw[Math.floor(Math.random() * babyGirlTaunts.draw.length)];
    updateBabyGirl('normal', taunt);
  }
}

// --- PAGE 3: SCRAPBOOK polaroid GALLERY ---
let currentCardIndex = 0;
const polaroidCards = document.querySelectorAll('.polaroid-card');

function cycleDeckCard(clickedIdx) {
  const card = polaroidCards[clickedIdx];
  
  // If clicked card is already active, flip it in 3D to reveal secret!
  if (clickedIdx === currentCardIndex) {
    playShutter();
    triggerCameraFlash();
    card.classList.toggle('flipped');
  } else {
    setDeckCard(clickedIdx);
  }
}

function triggerCameraFlash() {
  const flash = document.getElementById('camera-flash');
  flash.classList.add('flash-active');
  setTimeout(() => {
    flash.classList.remove('flash-active');
  }, 100);
}

function nextDeckCard() {
  polaroidCards.forEach(c => c.classList.remove('flipped'));
  let nextIdx = (currentCardIndex + 1) % polaroidCards.length;
  setDeckCard(nextIdx);
}

function prevDeckCard() {
  polaroidCards.forEach(c => c.classList.remove('flipped'));
  let prevIdx = (currentCardIndex - 1 + polaroidCards.length) % polaroidCards.length;
  setDeckCard(prevIdx);
}

function setDeckCard(index) {
  playPop();
  currentCardIndex = index;
  
  polaroidCards.forEach((card, idx) => {
    card.className = 'polaroid-card';
    
    const stackPosition = (idx - currentCardIndex + polaroidCards.length) % polaroidCards.length;
    
    if (stackPosition === 0) {
      card.classList.add('active-card');
      const rect = card.getBoundingClientRect();
      emitHearts(rect.left + rect.width/2, rect.top + rect.height/2, 10);
    } else if (stackPosition === 1) {
      card.classList.add('stack-2');
    } else if (stackPosition === 2) {
      card.classList.add('stack-3');
    } else {
      card.classList.add('stack-4');
    }
  });
  
  // Sync dots
  const dots = document.querySelectorAll('.deck-indicators .dot');
  dots.forEach((dot, idx) => {
    if (idx === currentCardIndex) {
      dot.classList.add('active-dot');
    } else {
      dot.classList.remove('active-dot');
    }
  });
}

// --- PAGE 4: BIRTHDAY CAKE PAGE ---
let blownCandlesCount = 0;
const totalCandles = 3;

function blowCandles() {
  if (blownCandlesCount >= totalCandles) return;
  
  playSwoosh();
  
  const candle = document.getElementById(`candle-${blownCandlesCount}`);
  if (candle) {
    const flameEl = candle.querySelector('.flame-element');
    const flameCore = candle.querySelector('.flame-core');
    const smoke = candle.querySelector('.smoke-puff');
    
    flameEl.style.display = 'none';
    flameCore.style.display = 'none';
    
    smoke.classList.remove('hidden');
    smoke.classList.add('blow-smoke');
    
    blownCandlesCount++;
  }
  
  if (blownCandlesCount === totalCandles) {
    triggerCakeFinale();
  }
}

function triggerCakeFinale() {
  playFanfare();
  
  // Dim sky to soft twilight
  document.body.className = 'cake-starry-bg';
  const skyTheme = document.getElementById('sky-theme');
  skyTheme.className = 'sky-background sky-twilight';
  
  // Continuous Canvas fireworks
  fireworkLoops = true;
  triggerFireworkBlast();
  
  // Confetti stream
  emitConfetti(canvas.width / 2, canvas.height / 2, 70);
  
  document.getElementById('blow-candles-btn').style.display = 'none';
  const revealPanel = document.getElementById('magical-birthday-announcement');
  revealPanel.style.display = 'block';
  setTimeout(() => revealPanel.classList.add('visible'), 200);
}

// --- PAGE 5: FINAL MESSAGE PAGE ---
let letterOpened = false;

function openLoveLetter() {
  if (letterOpened) return;
  letterOpened = true;
  
  playPop();
  playChime();
  
  const envBox = document.getElementById('love-envelope-box');
  envBox.classList.add('open');
  
  const envRect = envBox.getBoundingClientRect();
  const heartsEmitter = setInterval(() => {
    emitHearts(envRect.left + envRect.width/2, envRect.top + envRect.height/2, 2);
  }, 350);
  
  setTimeout(() => {
    clearInterval(heartsEmitter);
    typeMessage();
  }, 1000);
}

function typeMessage() {
  const container = document.getElementById('typewriter-love-message');
  let charIdx = 0;
  
  function typeChar() {
    if (charIdx < loveLetterText.length) {
      const char = loveLetterText.charAt(charIdx);
      container.textContent += char;
      
      // Pitch typewriter ticking click arpeggios (skip spaces and newlines)
      if (charIdx % 2 === 0 && char !== ' ' && char !== '\n') {
        playTypewriter();
      }
      
      charIdx++;
      
      const scrollArea = document.querySelector('.letter-scroll-area');
      scrollArea.scrollTop = scrollArea.scrollHeight;
      
      // Calculate dynamic delay based on character for emotional pacing
      let delay = Math.random() * 25 + 20; // Default typing speed
      
      if (char === '.' || char === '?' || char === '!') {
        delay = 650;
      } else if (char === ',' || char === '—') {
        delay = 350;
      } else if (char === '…') {
        delay = 900;
      } else if (char === '\n') {
        delay = 550; // Pause between thoughts/paragraphs
      }
      
      setTimeout(typeChar, delay);
    } else {
      triggerLoveFinale();
    }
  }
  
  typeChar();
}

function triggerLoveFinale() {
  // Slow peaceful scale/zoom transition
  document.getElementById('app-container').classList.add('cinematic-zoom');
  
  const finalPanel = document.getElementById('final-cinematic-scene');
  finalPanel.style.display = 'block';
  setTimeout(() => finalPanel.classList.add('visible'), 500);
  
  // Continuous gentle stream of hearts
  setInterval(() => {
    particles.push(new Particle(Math.random() * canvas.width, canvas.height + 20, 'heart'));
  }, 600);
}

// --- BASE HIGH-PERFORMANCE CANVAS PARTICLE SYSTEM ---

const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');

let particles = [];
let animId = null;
let fireworkTimer = null;
let fireworkLoops = false;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
  constructor(x, y, type = 'sparkle') {
    this.x = x;
    this.y = y;
    this.type = type; 
    this.size = Math.random() * 8 + 4;
    this.color = this.getRandomColor(type);
    
    this.alpha = 1;
    this.rotation = Math.random() * Math.PI * 2;
    this.rotSpeed = Math.random() * 0.05 - 0.025;
    this.life = type === 'firework' ? Math.random() * 60 + 40 : 100;
    this.gravity = type === 'firework' ? 0.08 : 0;
    
    // Slow down speed values for calm, peaceful drifting
    if (type === 'sparkle') {
      this.vx = Math.random() * 0.6 - 0.3;
      this.vy = -(Math.random() * 0.7 + 0.3);
      this.size = Math.random() * 5 + 2.5;
    } else if (type === 'balloon') {
      this.vx = Math.random() * 1.2 - 0.6;
      this.vy = -(Math.random() * 1.0 + 0.5);
    } else if (type === 'firework') {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 4 + 2;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;
      this.size = Math.random() * 3 + 1.5;
      this.gravity = 0.08;
    } else if (type === 'confetti') {
      this.vx = Math.random() * 4 - 2;
      this.vy = Math.random() * 4 - 5;
      this.size = Math.random() * 10 + 6;
      this.gravity = 0.12;
    } else {
      // Default (hearts/leaves)
      this.vx = Math.random() * 1.4 - 0.7;
      this.vy = -(Math.random() * 1.2 + 0.6);
    }
  }
  
  getRandomColor(type) {
    const pinks = ['#FFD8DE', '#FFBFCB', '#FF96A8', '#FF5A79']; // Cozy warm rose gold pinks
    const softs = ['#FFD8DE', '#CCE4F7', '#FFF5E6', '#FFF0F3'];
    const brights = ['#FF5A79', '#FFBFCB', '#CCE4F7', '#FFA500', '#FFD700', '#9C27B0', '#4CAF50'];
    
    if (type === 'heart') return pinks[Math.floor(Math.random() * pinks.length)];
    if (type === 'balloon') return brights[Math.floor(Math.random() * brights.length)];
    if (type === 'confetti') return brights[Math.floor(Math.random() * brights.length)];
    if (type === 'firework') return brights[Math.floor(Math.random() * brights.length)];
    return softs[Math.floor(Math.random() * softs.length)];
  }
  
  update() {
    this.x += this.vx;
    this.vy += this.gravity;
    this.y += this.vy;
    this.rotation += this.rotSpeed;
    
    if (this.type === 'firework') {
      this.vx *= 0.98;
      this.vy *= 0.98;
      this.alpha = this.life / 100;
      this.life -= 1.8;
    } else if (this.type === 'confetti') {
      this.alpha = this.life / 100;
      this.life -= 1;
    } else if (this.type === 'balloon') {
      this.x += Math.sin(this.y / 20) * 0.3;
    } else if (this.type === 'heart') {
      this.x += Math.sin(this.y / 15) * 0.5;
      this.alpha -= 0.005;
    } else {
      this.alpha -= 0.003;
    }
  }
  
  draw() {
    ctx.save();
    ctx.globalAlpha = Math.max(0, this.alpha);
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotation);
    
    if (this.type === 'heart') {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-this.size/2, -this.size/2, -this.size, 0, 0, this.size);
      ctx.bezierCurveTo(this.size, 0, this.size/2, -this.size/2, 0, 0);
      ctx.fillStyle = this.color;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#4A3E3D';
      ctx.stroke();
    } else if (this.type === 'balloon') {
      ctx.beginPath();
      ctx.ellipse(0, 0, this.size, this.size * 1.3, 0, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = '#4A3E3D';
      ctx.stroke();
      
      ctx.beginPath();
      ctx.moveTo(0, this.size * 1.3);
      ctx.quadraticCurveTo(5, this.size * 1.3 + 10, 0, this.size * 1.3 + 22);
      ctx.strokeStyle = '#4A3E3D';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    } else if (this.type === 'confetti') {
      ctx.fillStyle = this.color;
      ctx.fillRect(-this.size/2, -this.size/4, this.size, this.size/2);
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = '#4A3E3D';
      ctx.stroke();
    } else if (this.type === 'firework') {
      ctx.beginPath();
      ctx.arc(0, 0, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 10;
      ctx.shadowColor = this.color;
      ctx.fill();
    } else {
      ctx.fillStyle = this.color;
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        ctx.lineTo(0, -this.size * 1.2);
        ctx.lineTo(this.size * 0.3, -this.size * 0.3);
        ctx.rotate(Math.PI / 2);
      }
      ctx.closePath();
      ctx.fill();
    }
    
    ctx.restore();
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  // Continuously spawn background sparks (calmer spawn rate)
  if (Math.random() < 0.035 && activePage !== 6 && activePage !== 7) {
    particles.push(new Particle(Math.random() * canvas.width, canvas.height + 10, 'sparkle'));
  }
  
  // Drifting sakura leaves on page 7 (climax letter page)
  if (activePage === 7 && Math.random() < 0.12) {
    const cherryPetal = new Particle(Math.random() * canvas.width, -20, 'heart');
    cherryPetal.vy = Math.random() * 1.2 + 0.8;
    cherryPetal.vx = Math.random() * 1.5 - 0.5;
    particles.push(cherryPetal);
  }
  
  particles.forEach((p, index) => {
    p.update();
    p.draw();
    
    if (p.y < -50 || p.y > canvas.height + 50 || p.x < -50 || p.x > canvas.width + 50 || p.alpha <= 0 || (p.type === 'firework' && p.life <= 0)) {
      particles.splice(index, 1);
    }
  });
  
  animId = requestAnimationFrame(animateParticles);
}
animId = requestAnimationFrame(animateParticles);

// Emitter functions
function emitConfetti(x, y, count = 40) {
  for (let i = 0; i < count; i++) {
    particles.push(new Particle(x, y, 'confetti'));
  }
}

function emitHearts(x, y, count = 15) {
  for (let i = 0; i < count; i++) {
    particles.push(new Particle(x, y, 'heart'));
  }
}

function spawnBalloonsLoop() {
  for (let i = 0; i < 8; i++) {
    setTimeout(() => {
      particles.push(new Particle(Math.random() * canvas.width, canvas.height + 50, 'balloon'));
    }, i * 400);
  }
}

function triggerFireworkBlast() {
  const x = Math.random() * (canvas.width * 0.7) + (canvas.width * 0.15);
  const y = Math.random() * (canvas.height * 0.4) + (canvas.height * 0.15);
  
  for (let i = 0; i < 35; i++) {
    particles.push(new Particle(x, y, 'firework'));
  }
  
  playPop();
  
  if (fireworkLoops) {
    fireworkTimer = setTimeout(triggerFireworkBlast, Math.random() * 800 + 400);
  }
}

// --- PAGE 1: INTERACTIVE GIFTS ---
const giftBoxStatus = { 1: false, 2: false };

function openGift(id) {
  if (giftBoxStatus[id]) return;
  giftBoxStatus[id] = true;
  
  playPop();
  playChime();
  
  const gift = document.getElementById(`gift-${id}`);
  gift.classList.add('opened');
  
  const rect = gift.getBoundingClientRect();
  emitHearts(rect.left + rect.width/2, rect.top + rect.height/2, 20);
  
  let giftTitle = id === 1 ? "Gift 1 Opened! 💖" : "Gift 2 Opened! 🎁";
  let giftDesc = id === 1 
    ? "A lifetime supply of warm cuddles and virtual hugs! Guaranteed to keep you warm forever! 🤗💕" 
    : "A folder full of a million digital forehead kisses! Tapped directly into your heart! 💋💋";
    
  setTimeout(() => {
    const welcome = document.querySelector('.welcome-container');
    const msgBox = document.createElement('div');
    msgBox.className = 'card fade-in-panel mt-3';
    msgBox.style.maxWidth = '320px';
    msgBox.style.margin = '10px auto';
    msgBox.style.boxShadow = '3px 3px 0 var(--color-dark)';
    msgBox.style.animation = 'pop-marker 0.5s var(--spring-ease) forwards';
    msgBox.innerHTML = `
      <h4 style="color: var(--color-red); font-family: var(--font-heading); margin-bottom: 5px;">${giftTitle}</h4>
      <p style="font-size: 0.9rem; line-height: 1.4;">${giftDesc}</p>
    `;
    welcome.insertBefore(msgBox, document.getElementById('start-surprise-btn'));
  }, 500);
}

// --- INTERACTIVE MOUSE & TOUCH TRAILING HEART SPARKLES ---
let lastPointerX = 0;
let lastPointerY = 0;
const pointerThreshold = 25; // Spawn a trailing heart every 25px of cursor travel

function spawnPointerTrail(e) {
  let clientX = 0;
  let clientY = 0;
  
  if (e.touches && e.touches.length > 0) {
    clientX = e.touches[0].clientX;
    clientY = e.touches[0].clientY;
  } else {
    clientX = e.clientX;
    clientY = e.clientY;
  }
  
  const dist = Math.hypot(clientX - lastPointerX, clientY - lastPointerY);
  if (dist > pointerThreshold) {
    const trailHeart = new Particle(clientX, clientY, 'heart');
    trailHeart.size = Math.random() * 5 + 3.5; // Cute tiny size
    trailHeart.vy = -(Math.random() * 0.8 + 0.4); // Rise slowly
    trailHeart.vx = Math.random() * 1.2 - 0.6; // Drift left or right gently
    trailHeart.alpha = 0.8; // Semi-transparent at first
    particles.push(trailHeart);
    
    lastPointerX = clientX;
    lastPointerY = clientY;
  }
}

document.addEventListener('mousemove', spawnPointerTrail);
document.addEventListener('touchmove', spawnPointerTrail, { passive: true });

