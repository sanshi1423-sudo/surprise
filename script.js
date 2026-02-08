// Valentine's Day Website Interactive Features

// Quiz variables
let currentQuestion = 1;
let quizCompleted = false;

// Quiz answers - CUSTOMIZE these for your relationship!
const quizAnswers = {
  1: "trip", // Where you first met - change this to match your story
  2: "all" // Your special song - change this to match your song
};

let noClickCount = 0;
let isYesClicked = false;

// Quiz Functions
function checkAnswer(questionNum, selectedAnswer) {
  const correctAnswer = quizAnswers[questionNum];
  const questionContainer = document.getElementById(`question${questionNum}`);
  const buttons = questionContainer.querySelectorAll(".quiz-btn");

  // Disable all buttons to prevent multiple clicks
  buttons.forEach((btn) => (btn.disabled = true));

  if (selectedAnswer === correctAnswer) {
    // Correct answer
    event.target.classList.add("correct");

    setTimeout(() => {
      if (questionNum === 1) {
        // Show question 2
        questionContainer.style.display = "none";
        document.getElementById("question2").style.display = "block";
        currentQuestion = 2;
      } else {
        // Quiz completed!
        questionContainer.style.display = "none";
        document.getElementById("quizSuccess").style.display = "block";
        quizCompleted = true;
      }
    }, 1500);
  } else {
    // Wrong answer
    event.target.classList.add("incorrect");

    setTimeout(() => {
      // Reset question
      buttons.forEach((btn) => {
        btn.disabled = false;
        btn.classList.remove("incorrect", "correct");
      });

      // Show hint message
      const questionText = questionContainer.querySelector(".question-text");
      const originalText = questionText.innerHTML;
      questionText.innerHTML =
        "Try again! Think about our special memories... 💭";
      questionText.style.color = "#e17055";

      setTimeout(() => {
        questionText.innerHTML = originalText;
        questionText.style.color = "#d63384";
      }, 2000);
    }, 1000);
  }
}

function showValentinePage() {
  // Hide quiz section
  document.getElementById("quizSection").style.display = "none";

  // Show valentine section with animation
  const valentineSection = document.getElementById("valentineSection");
  valentineSection.style.display = "block";
  valentineSection.style.animation = "cardEntry 1s ease-out";
}

// Fun responses for the "Maybe Later" button with emojis
const noButtonTexts = [
  "Are you sure? 🥺",
  "Think again! 💕",
  "Don't leave me! 😭",
  "Pretty please? 🙏",
  "Free hugs! 🤗",
  "You're kidding right? 😅",
  "Come on! 😘",
  "One tiny chance? 🤏",
  "You're breaking my heart! 💔",
  "I will change the bedsheets! 🛏️",
  "Free massages! 💆‍♂️",
  "But I love you! 😍",
  "Just this once? 🥹",
  "Please reconsider! 🤔",
  "Last chance! 😢",
  "You win this round! 😤",
  "I give up! 🏳️",
  "I am persistent! 💪",
  "I'll be here when you change your mind! 🥰"
];

// Handle "Yes" button click
function handleYes() {
  if (isYesClicked) return; // Prevent multiple clicks

  isYesClicked = true;

  // Hide the buttons
  const buttonsContainer = document.querySelector(".buttons-container");
  buttonsContainer.style.display = "none";

  // Show success message with animation
  const successMessage = document.getElementById("successMessage");
  successMessage.classList.add("show");

  // Create celebration effect
  createConfetti();

  // Play success sound (if available)
  playSuccessSound();

  // Add extra heart animations
  createExtraHearts();

  // Change background to more celebratory
  document.body.style.background =
    "linear-gradient(135deg, #ff9a9e 0%, #fad0c4 25%, #ffecd2 50%, #fcb69f 75%, #ff9a9e 100%)";
}

// Handle "Maybe Later" button click with playful behavior
function handleNo() {
  if (isYesClicked) return; // Don't allow interaction after yes is clicked

  // Maximum of 20 clicks, then remove the "No" button
  if (noClickCount >= 20) {
    const noBtn = document.getElementById("noBtn");
    noBtn.style.display = "none";

    // Add a message encouraging to click "Yes"
    const buttonsContainer = document.querySelector(".buttons-container");
    const encouragementMsg = document.createElement("p");
    encouragementMsg.innerHTML =
      "Looks like 'No' isn't an option anymore! 😏💕";
    encouragementMsg.style.color = "#c2185b";
    encouragementMsg.style.fontWeight = "600";
    encouragementMsg.style.marginTop = "20px";
    encouragementMsg.style.animation = "fadeInUp 1s ease-out";
    buttonsContainer.appendChild(encouragementMsg);

    return;
  }

  const noBtn = document.getElementById("noBtn");

  // Add shake animation
  noBtn.classList.add("shake");
  setTimeout(() => noBtn.classList.remove("shake"), 500);

  // Change button text with new message and emoji
  if (noClickCount < noButtonTexts.length) {
    noBtn.textContent = noButtonTexts[noClickCount];
  } else {
    // After running out of messages, cycle through the last few
    const cycleMessages = [
      "Still no? 😏",
      "Seriously? 🤨",
      "I'm persistent! 💪",
      "Never giving up! 🔥"
    ];
    noBtn.textContent = cycleMessages[noClickCount % cycleMessages.length];
  }

  noClickCount++;

  // Move button outside the card area
  moveButtonOutsideCard(noBtn);
}

// Move button to random position outside the card area
function moveButtonOutsideCard(button) {
  // Define the card area (approximate center area to avoid)
  const cardLeft = 20; // 20% from left
  const cardRight = 80; // 80% from left
  const cardTop = 15; // 15% from top
  const cardBottom = 85; // 85% from top

  let randomXPercent, randomYPercent;

  // Choose a random zone outside the card
  const zone = Math.floor(Math.random() * 4);

  switch (zone) {
    case 0: // Left side
      randomXPercent = 5 + Math.random() * 10; // 5-15%
      randomYPercent = 5 + Math.random() * 90; // 5-95%
      break;
    case 1: // Right side
      randomXPercent = 85 + Math.random() * 10; // 85-95%
      randomYPercent = 5 + Math.random() * 90; // 5-95%
      break;
    case 2: // Top area
      randomXPercent = 5 + Math.random() * 90; // 5-95%
      randomYPercent = 5 + Math.random() * 8; // 5-13%
      break;
    case 3: // Bottom area
      randomXPercent = 5 + Math.random() * 90; // 5-95%
      randomYPercent = 87 + Math.random() * 8; // 87-95%
      break;
  }

  // Position the button using percentages
  button.style.position = "fixed";
  button.style.left = randomXPercent + "%";
  button.style.top = randomYPercent + "%";
  button.style.zIndex = "1000";
  button.style.transition = "all 0.5s ease";

  // Add a little bounce effect when it moves
  button.style.transform = "scale(1.1)";
  setTimeout(() => {
    button.style.transform = "scale(1)";
  }, 200);
}

// Create confetti effect
function createConfetti() {
  const colors = [
    "#ff6b6b",
    "#4ecdc4",
    "#45b7d1",
    "#96ceb4",
    "#ffeaa7",
    "#dda0dd",
    "#ff7675"
  ];

  for (let i = 0; i < 50; i++) {
    setTimeout(() => {
      const confetti = document.createElement("div");
      confetti.style.position = "fixed";
      confetti.style.left = Math.random() * 100 + "%";
      confetti.style.top = "-10px";
      confetti.style.width = "10px";
      confetti.style.height = "10px";
      confetti.style.backgroundColor =
        colors[Math.floor(Math.random() * colors.length)];
      confetti.style.borderRadius = "50%";
      confetti.style.pointerEvents = "none";
      confetti.style.zIndex = "1000";
      confetti.style.animation = "confettiFall 3s linear forwards";

      document.body.appendChild(confetti);

      // Remove confetti after animation
      setTimeout(() => {
        if (confetti.parentNode) {
          confetti.parentNode.removeChild(confetti);
        }
      }, 3000);
    }, i * 100);
  }
}

// Create extra floating hearts for celebration
function createExtraHearts() {
  for (let i = 0; i < 20; i++) {
    setTimeout(() => {
      const heart = document.createElement("div");
      heart.innerHTML = "💕";
      heart.style.position = "fixed";
      heart.style.left = Math.random() * 100 + "%";
      heart.style.top = "100vh";
      heart.style.fontSize = "24px";
      heart.style.pointerEvents = "none";
      heart.style.zIndex = "999";
      heart.style.animation = "celebrationHearts 4s ease-out forwards";

      document.body.appendChild(heart);

      // Remove heart after animation
      setTimeout(() => {
        if (heart.parentNode) {
          heart.parentNode.removeChild(heart);
        }
      }, 4000);
    }, i * 200);
  }
}

// Play success sound (Web Audio API - simple beep)
function playSuccessSound() {
  try {
    const audioContext = new (
      window.AudioContext || window.webkitAudioContext
    )();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.type = "sine";

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(
      0.01,
      audioContext.currentTime + 0.5
    );

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
  } catch (error) {
    // Audio might not be supported, that's okay
    console.log("Audio not supported");
  }
}

// Add extra animations to CSS dynamically
const style = document.createElement("style");
style.textContent = `
    @keyframes confettiFall {
        to {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
    
    @keyframes celebrationHearts {
        0% {
            transform: translateY(0) scale(1);
            opacity: 1;
        }
        50% {
            transform: translateY(-50vh) scale(1.2);
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) scale(0.8);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Add some extra interactivity on page load
document.addEventListener("DOMContentLoaded", function () {
  // Add floating effect to the main card
  const card = document.querySelector(".valentine-card");

  setInterval(() => {
    if (!isYesClicked) {
      card.style.transform =
        "translateY(" + Math.sin(Date.now() * 0.001) * 3 + "px)";
    }
  }, 16);

  // Add click effect to hearts
  document.querySelectorAll(".heart").forEach((heart) => {
    heart.addEventListener("click", function () {
      this.style.animation = "none";
      this.style.transform = "scale(1.5)";
      setTimeout(() => {
        this.style.animation = "";
        this.style.transform = "";
      }, 300);
    });
  });
});

// Easter egg: Typing "valentine" shows extra message
let typedKeys = "";
document.addEventListener("keypress", function (e) {
  typedKeys += e.key.toLowerCase();
  if (typedKeys.includes("valentine")) {
    const easterEgg = document.createElement("div");
    easterEgg.innerHTML =
      "🎉 You found the secret! You must really love her! 🎉";
    easterEgg.style.position = "fixed";
    easterEgg.style.top = "10px";
    easterEgg.style.left = "50%";
    easterEgg.style.transform = "translateX(-50%)";
    easterEgg.style.background = "rgba(255, 255, 255, 0.9)";
    easterEgg.style.padding = "10px 20px";
    easterEgg.style.borderRadius = "20px";
    easterEgg.style.zIndex = "10000";
    easterEgg.style.animation = "fadeInUp 0.5s ease-out";

    document.body.appendChild(easterEgg);

    setTimeout(() => {
      if (easterEgg.parentNode) {
        easterEgg.parentNode.removeChild(easterEgg);
      }
    }, 3000);

    typedKeys = ""; // Reset
  }

  // Keep only last 10 characters
  if (typedKeys.length > 10) {
    typedKeys = typedKeys.slice(-10);
  }
});
