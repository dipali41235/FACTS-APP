const apiUrl = "https://api.api-ninjas.com/v1/facts";
const apiKey = "tmzQqPk8v0EuGfP1d7pWBw==sTExHT0IOuEvNul1";

let factCounter = 0;

// Fun fact icons to rotate through
const factIcons = ['🎯', '🌟', '💡', '🔥', '⚡', '🎪', '🎨', '🎭', '🎪', '🌈'];
let currentIconIndex = 0;

async function getFact() {
  const factText = document.getElementById("fact-text");
  const factButton = document.getElementById("fact-btn");
  const factIcon = document.querySelector(".fact-icon");
  const counter = document.getElementById("counter");
  
  try {
    // Disable button and show loading state
    factButton.disabled = true;
    factText.className = "fact-text fact-loading";
    factText.textContent = "Finding an amazing fact for you...";
    
    // Add loading animation to icon
    factIcon.style.animation = "spin 1s linear infinite";
  
    
    const response = await fetch(apiUrl, {
      headers: { "X-Api-Key": apiKey }
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    
    // Simulate a small delay for better UX
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Update fact counter
    factCounter++;
    counter.textContent = factCounter;
    counter.parentElement.style.animation = "factSlideIn 0.5s ease-out";
    
    // Change icon
    currentIconIndex = (currentIconIndex + 1) % factIcons.length;
    factIcon.textContent = factIcons[currentIconIndex];
    factIcon.style.animation = "bounce 1.5s ease-in-out infinite";
    
    // Update fact text with animation
    factText.className = "fact-text fact-enter";
    factText.textContent = data[0].fact;
    
    // Add celebration effect
    createCelebrationEffect();
    
  } catch (error) {
    console.error("Error fetching fact:", error);
    
    // Show error with a friendly message
    factText.className = "fact-text";
    factText.textContent = "Oops! Couldn't fetch a new fact right now. Please try again! 🔄";
    
    // Reset icon
    factIcon.style.animation = "bounce 1.5s ease-in-out infinite";
    
  } finally {
    // Re-enable button
    factButton.disabled = false;
    
    // Reset counter animation
    setTimeout(() => {
      counter.parentElement.style.animation = "";
    }, 500);
  }
}

function createCelebrationEffect() {
  // Create floating particles
  for (let i = 0; i < 6; i++) {
    setTimeout(() => {
      createParticle();
    }, i * 100);
  }
}

function createParticle() {
  const particle = document.createElement('div');
  const emojis = ['✨', '🎉', '⭐', '💫', '🌟'];
  
  particle.textContent = emojis[Math.floor(Math.random() * emojis.length)];
  particle.style.position = 'fixed';
  particle.style.fontSize = '1.5rem';
  particle.style.pointerEvents = 'none';
  particle.style.zIndex = '1000';
  
  // Start from button area
  const factButton = document.getElementById("fact-btn");
  const buttonRect = factButton.getBoundingClientRect();
  
  particle.style.left = (buttonRect.left + buttonRect.width / 2) + 'px';
  particle.style.top = (buttonRect.top + buttonRect.height / 2) + 'px';
  
  document.body.appendChild(particle);
  
  // Animate particle
  const angle = (Math.random() * 360) * Math.PI / 180;
  const distance = 100 + Math.random() * 100;
  const duration = 1500 + Math.random() * 1000;
  
  particle.animate([
    {
      transform: 'translate(0, 0) scale(1) rotate(0deg)',
      opacity: 1
    },
    {
      transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(0) rotate(360deg)`,
      opacity: 0
    }
  ], {
    duration: duration,
    easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
  }).onfinish = () => {
    document.body.removeChild(particle);
  };
}

// Add keyboard shortcut
document.addEventListener('keydown', (e) => {
  if (e.code === 'Space' && !e.target.matches('input, textarea')) {
    e.preventDefault();
    getFact();
  }
});

// Add button click animation
document.getElementById("fact-btn").addEventListener('click', function() {
  this.style.animation = 'none';
  setTimeout(() => {
    this.style.animation = '';
  }, 10);
});

// Load the first fact when page opens
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    getFact();
  }, 1000);
});

// Add smooth scrolling for mobile
if (window.innerWidth <= 600) {
  document.body.style.overflowY = 'auto';
}