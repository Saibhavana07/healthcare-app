/**
 * Health Data Simulator - Simulates real smartwatch/wearable data
 * Generates realistic health metrics with natural variation
 */

class HealthDataSimulator {
  constructor() {
    this.baseData = {
      heartRate: 72,
      steps: 8234,
      distance: 5.2,
      caloriesBurned: 450,
      temperature: 98.6,
      bloodPressureSys: 120,
      bloodPressureDia: 80,
      oxygenLevel: 98,
      stressLevel: 35,
      sleepQuality: 85,
    };

    this.activityState = this.getActivityState();
    this.lastUpdate = Date.now();
    this.listeners = [];
  }

  // Determine if user is active, resting, sleeping, etc.
  getActivityState() {
    const hour = new Date().getHours();
    
    if (hour >= 6 && hour < 9) return 'waking-up';
    if (hour >= 9 && hour < 17) return 'active';
    if (hour >= 17 && hour < 20) return 'moderate';
    if (hour >= 20 && hour < 23) return 'winding-down';
    return 'sleeping';
  }

  // Subscribe to data updates
  subscribe(callback) {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter(l => l !== callback);
    };
  }

  // Notify all subscribers
  notifyListeners() {
    const data = this.getCurrentData();
    this.listeners.forEach(callback => callback(data));
  }

  // Get current realistic health data
  getCurrentData() {
    this.updateMetrics();
    
    return {
      heartRate: Math.round(this.baseData.heartRate),
      bloodPressure: `${this.baseData.bloodPressureSys}/${this.baseData.bloodPressureDia}`,
      bloodPressureSys: Math.round(this.baseData.bloodPressureSys),
      bloodPressureDia: Math.round(this.baseData.bloodPressureDia),
      oxygenLevel: Math.round(this.baseData.oxygenLevel),
      temperature: this.baseData.temperature,
      steps: Math.round(this.baseData.steps),
      distance: this.baseData.distance.toFixed(2),
      caloriesBurned: Math.round(this.baseData.caloriesBurned),
      stressLevel: Math.round(this.baseData.stressLevel),
      sleepQuality: Math.round(this.baseData.sleepQuality),
      waterIntake: `${Math.round(5 + Math.random() * 3)}/8 cups`,
      timestamp: new Date().toISOString(),
      activityState: this.activityState,
      mood: this.getMood(),
      energyLevel: Math.round(100 - this.baseData.stressLevel),
    };
  }

  // Update metrics based on activity and time
  updateMetrics() {
    const timeDiff = (Date.now() - this.lastUpdate) / 1000; // seconds
    this.activityState = this.getActivityState();

    // Heart rate variation based on activity
    let hrChange = 0;
    let stressChange = 0;

    switch (this.activityState) {
      case 'active':
        hrChange = (Math.random() - 0.3) * 3; // More active
        stressChange = (Math.random() - 0.5) * 1;
        this.baseData.steps += (Math.random() * 2 + 0.5); // Add steps
        this.baseData.distance += (Math.random() * 0.001 + 0.0002);
        this.baseData.caloriesBurned += (Math.random() * 0.2 + 0.1);
        break;

      case 'moderate':
        hrChange = (Math.random() - 0.4) * 2;
        stressChange = (Math.random() - 0.3) * 1;
        this.baseData.steps += (Math.random() * 1 + 0.2);
        this.baseData.distance += (Math.random() * 0.0005 + 0.00005);
        this.baseData.caloriesBurned += (Math.random() * 0.1 + 0.05);
        break;

      case 'winding-down':
        hrChange = (Math.random() - 0.6) * 1.5;
        stressChange = (Math.random() - 0.2) * 0.8;
        this.baseData.steps += (Math.random() * 0.5);
        break;

      case 'sleeping':
        hrChange = (Math.random() - 0.8) * 2; // HR drops during sleep
        stressChange = (Math.random() - 0.9) * 0.5;
        break;

      case 'waking-up':
        hrChange = (Math.random() - 0.2) * 2;
        stressChange = (Math.random() - 0.4) * 1;
        break;
    }

    // Apply changes with smoothing
    this.baseData.heartRate += hrChange;
    this.baseData.heartRate = Math.max(55, Math.min(120, this.baseData.heartRate)); // Keep in range

    this.baseData.stressLevel += stressChange;
    this.baseData.stressLevel = Math.max(10, Math.min(90, this.baseData.stressLevel));

    // Blood pressure gradually changes with heart rate
    const bpVariance = (this.baseData.heartRate - 72) * 0.15;
    this.baseData.bloodPressureSys = 120 + bpVariance + (Math.random() - 0.5) * 2;
    this.baseData.bloodPressureDia = 80 + bpVariance * 0.6 + (Math.random() - 0.5) * 1;

    // Oxygen level inversely related to activity
    const oxygenVariance = Math.max(-2, Math.min(2, hrChange * 0.2));
    this.baseData.oxygenLevel = 98 - oxygenVariance + (Math.random() - 0.5) * 0.5;
    this.baseData.oxygenLevel = Math.max(94, Math.min(100, this.baseData.oxygenLevel));

    // Temperature slight variation
    this.baseData.temperature += (Math.random() - 0.5) * 0.05;
    this.baseData.temperature = Math.max(97.5, Math.min(99.5, this.baseData.temperature));

    // Sleep quality improves over night, decreases throughout day
    if (this.activityState === 'sleeping') {
      this.baseData.sleepQuality += Math.random() * 1;
      this.baseData.sleepQuality = Math.min(95, this.baseData.sleepQuality);
    } else {
      this.baseData.sleepQuality = Math.max(30, this.baseData.sleepQuality - Math.random() * 0.5);
    }

    this.lastUpdate = Date.now();
  }

  // Get mood based on stress and energy
  getMood() {
    const stress = this.baseData.stressLevel;
    const energy = 100 - stress;

    if (energy > 80) return 'Excellent 😄';
    if (energy > 60) return 'Great 😊';
    if (energy > 40) return 'Good 🙂';
    if (energy > 20) return 'Okay 😐';
    return 'Tired 😴';
  }

  // Get health status
  getHealthStatus() {
    const hr = this.baseData.heartRate;
    const bp = `${this.baseData.bloodPressureSys}/${this.baseData.bloodPressureDia}`;
    const o2 = this.baseData.oxygenLevel;

    let status = 'Normal ✅';
    let severity = 'good';

    if (hr < 60 || hr > 100) {
      status = 'Heart Rate Elevated ⚠️';
      severity = 'warning';
    }
    if (this.baseData.bloodPressureSys > 140 || this.baseData.bloodPressureSys < 100) {
      status = 'Blood Pressure Alert ⚠️';
      severity = 'warning';
    }
    if (o2 < 95) {
      status = 'Low Oxygen ⚠️';
      severity = 'critical';
    }

    return { status, severity, hr, bp, o2 };
  }

  // Start continuous updates
  startRealTimeUpdates(interval = 2000) {
    this.updateInterval = setInterval(() => {
      this.notifyListeners();
    }, interval);

    return () => clearInterval(this.updateInterval);
  }

  // Stop updates
  stopRealTimeUpdates() {
    if (this.updateInterval) {
      clearInterval(this.updateInterval);
    }
  }

  // Get activity-specific insights
  getActivityInsights() {
    const { activityState, steps, heartRate, stressLevel } = this.baseData;

    const insights = {
      'active': [
        '💪 Great activity level!',
        `Heart rate: ${Math.round(heartRate)} bpm (elevated)`,
        `Keep it up for 30+ minutes for cardio benefits`,
      ],
      'moderate': [
        '🚶 Good movement pace',
        'Perfect for daily activity goals',
        'Maintain this level for sustained health',
      ],
      'winding-down': [
        '🧘 Relaxing mode',
        'Perfect time for stretching or meditation',
        'Stress levels normalizing',
      ],
      'sleeping': [
        '😴 Getting restorative sleep',
        'Heart rate is naturally lower',
        'Body is recovering and repairing',
      ],
      'waking-up': [
        '🌅 Good morning!',
        'Heart rate increasing gradually',
        'Hydrate and start the day strong',
      ],
    };

    return insights[activityState] || [];
  }
}

// Create singleton instance
let simulatorInstance = null;

export const getHealthSimulator = () => {
  if (!simulatorInstance) {
    simulatorInstance = new HealthDataSimulator();
  }
  return simulatorInstance;
};

export default HealthDataSimulator;
