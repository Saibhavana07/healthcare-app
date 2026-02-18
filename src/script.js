// script.js

// --- Screen Navigation ---
function showScreen(screenId) {
  const screens = ['home', 'info', 'emergency', 'chat', 'dashboard'];
  screens.forEach(id => {
    document.getElementById(id).style.display = (id === screenId) ? 'block' : 'none';
  });
}

// --- Emergency Alert ---
function sendEmergency() {
  const name = document.getElementById('userName').value;
  const email = document.getElementById('contactEmail').value;

  if (!name || !email) {
    document.getElementById('alertStatus').innerText = "Please enter both name and email!";
    return;
  }

  // Simulate sending alert
  document.getElementById('alertStatus').innerText = `Emergency alert sent for ${name} to ${email}!`;
}

// --- AI Chatbot ---
function chatResponse() {
  const question = document.getElementById('userQuestion').value.toLowerCase();
  let reply = "Sorry, I don't understand that.";

  if (question.includes("hello")) reply = "Hello! How are you feeling today?";
  else if (question.includes("health")) reply = "Remember to drink water, sleep well, and exercise!";
  else if (question.includes("emergency")) reply = "Click the Emergency Alert button to send help!";
    else if (question.includes("points")) reply = "Check your dashboard for health points!";
  
    document.getElementById('chatResponse').innerText = reply;
    document.getElementById('userQuestion').value = '';
  }
