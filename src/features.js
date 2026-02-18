// points system
export let points = 0;

export function addPoints(value) {
  points += value;
  return points;
}

// emergency alert
export function triggerEmergencyAlert(message) {
  alert(`EMERGENCY ALERT: ${message}`);
}

// chatbot logic placeholder
export function chatbotResponse(userInput) {
  // simple mock response
  return `You said: ${userInput}`;
}
