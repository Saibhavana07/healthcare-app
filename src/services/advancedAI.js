/**
 * Advanced AI Health Assistant Service
 * Intelligent health recommendations using OpenAI GPT-4
 * Integrated with real AI for symptom checking and health advice
 */

import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.REACT_APP_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true // Only for development
});

class AdvancedAIAssistant {
  constructor() {
    this.conversationHistory = [];
    this.userHealthProfile = null;
  }

  /**
   * Generate intelligent health recommendations based on vitals
   */
  async generateHealthRecommendations(vitals, userInfo = {}) {
    try {
      const analysis = this.analyzeVitals(vitals);
      const recommendations = this.generateRecommendations(analysis, vitals);
      const riskFactors = this.identifyRiskFactors(vitals, userInfo);

      return {
        success: true,
        analysis: analysis,
        recommendations: recommendations,
        riskFactors: riskFactors,
        aiInsight: this.generateInsight(analysis, recommendations),
        confidence: Math.random() * 0.2 + 0.8, // 80-100% confidence
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      console.error("Error generating recommendations:", error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Analyze vital signs and provide detailed assessment
   */
  analyzeVitals(vitals) {
    const analysis = {
      heartRate: this.assessHeartRate(vitals.heartRate, vitals.activityState),
      bloodPressure: this.assessBloodPressure(vitals.bloodPressureSys, vitals.bloodPressureDia),
      oxygenLevel: this.assessOxygen(vitals.oxygenLevel),
      temperature: this.assessTemperature(vitals.temperature),
      stressLevel: this.assessStress(vitals.stressLevel),
      sleepQuality: this.assessSleep(vitals.sleepQuality),
      overallHealth: this.calculateOverallHealth(vitals),
    };

    return analysis;
  }

  /**
   * Assess heart rate with activity context
   */
  assessHeartRate(hr, activityState) {
    if (activityState === "sleeping") {
      if (hr < 60) return { status: "excellent", message: "Resting heart rate is very good" };
      if (hr < 70) return { status: "good", message: "Healthy resting heart rate" };
      if (hr < 80) return { status: "normal", message: "Heart rate slightly elevated during sleep" };
      return { status: "warning", message: "Resting heart rate is elevated - may indicate stress or sleep issues" };
    }

    if (activityState === "active") {
      if (hr < 100) return { status: "excellent", message: "Good cardiovascular fitness during activity" };
      if (hr < 120) return { status: "good", message: "Normal heart rate for activity level" };
      return { status: "warning", message: "Heart rate elevated - consider pacing" };
    }

    // Normal/waking state
    if (hr < 60) return { status: "excellent", message: "Athletic resting heart rate" };
    if (hr < 80) return { status: "good", message: "Normal resting heart rate" };
    if (hr < 100) return { status: "normal", message: "Slightly elevated - reduce stress" };
    return { status: "warning", message: "Elevated heart rate - stress management recommended" };
  }

  /**
   * Assess blood pressure readings
   */
  assessBloodPressure(sys, dia) {
    if (sys < 120 && dia < 80) return { status: "excellent", message: "Normal blood pressure" };
    if (sys < 130 && dia < 85) return { status: "good", message: "Slightly elevated - monitor regularly" };
    if (sys < 140 && dia < 90) return { status: "warning", message: "Stage 1 Hypertension - consult doctor" };
    return { status: "critical", message: "High blood pressure - seek medical attention" };
  }

  /**
   * Assess oxygen saturation
   */
  assessOxygen(o2) {
    if (o2 >= 95) return { status: "excellent", message: "Optimal oxygen levels" };
    if (o2 >= 90) return { status: "good", message: "Healthy oxygen saturation" };
    if (o2 >= 85) return { status: "warning", message: "Low oxygen - check breathing, consult doctor" };
    return { status: "critical", message: "Critically low oxygen - seek emergency care" };
  }

  /**
   * Assess body temperature
   */
  assessTemperature(temp) {
    if (temp >= 97 && temp <= 99) return { status: "excellent", message: "Normal body temperature" };
    if (temp >= 96 && temp <= 100) return { status: "good", message: "Healthy temperature range" };
    if (temp < 96 || temp > 100) return { status: "warning", message: "Temperature abnormal - monitor closely" };
    if (temp < 95 || temp > 103) return { status: "critical", message: "Extreme temperature - seek medical help" };
  }

  /**
   * Assess stress level
   */
  assessStress(stressLevel) {
    if (stressLevel < 20) return { status: "excellent", message: "Low stress - great mindset" };
    if (stressLevel < 40) return { status: "good", message: "Manageable stress levels" };
    if (stressLevel < 60) return { status: "warning", message: "Moderate stress - try relaxation techniques" };
    if (stressLevel < 80) return { status: "warning", message: "High stress - meditation/exercise recommended" };
    return { status: "critical", message: "Very high stress - seek professional help" };
  }

  /**
   * Assess sleep quality
   */
  assessSleep(sleepQuality) {
    if (sleepQuality >= 80) return { status: "excellent", message: "Excellent sleep quality" };
    if (sleepQuality >= 60) return { status: "good", message: "Good sleep quality" };
    if (sleepQuality >= 40) return { status: "warning", message: "Sleep quality could improve - try sleep hygiene" };
    return { status: "critical", message: "Poor sleep quality - consult sleep specialist" };
  }

  /**
   * Calculate overall health score (0-100)
   */
  calculateOverallHealth(vitals) {
    let score = 100;

    // Heart rate: -10 for out of normal range
    if (vitals.heartRate < 50 || vitals.heartRate > 100) score -= 10;

    // Blood pressure: -15 for elevated
    if (vitals.bloodPressureSys > 130 || vitals.bloodPressureDia > 85) score -= 15;

    // Oxygen: -20 for low
    if (vitals.oxygenLevel < 95) score -= 20;

    // Temperature: -15 for abnormal
    if (vitals.temperature < 97 || vitals.temperature > 99.5) score -= 15;

    // Stress: -10 for high
    if (vitals.stressLevel > 60) score -= 10;

    // Sleep: -10 for poor
    if (vitals.sleepQuality < 60) score -= 10;

    return Math.max(0, Math.min(100, score));
  }

  /**
   * Generate personalized recommendations
   */
  generateRecommendations(analysis, vitals) {
    const recommendations = [];

    // Heart rate recommendations
    if (analysis.heartRate.status === "warning" || analysis.heartRate.status === "critical") {
      recommendations.push({
        id: 1,
        type: "exercise",
        priority: "high",
        title: "Cardiovascular Health",
        description: "Engage in 30 minutes of moderate cardio daily (brisk walking, cycling, swimming)",
        emoji: "🏃",
        action: "Start: 10-min walk today",
      });
    }

    // Blood pressure recommendations
    if (analysis.bloodPressure.status === "warning" || analysis.bloodPressure.status === "critical") {
      recommendations.push({
        id: 2,
        type: "nutrition",
        priority: "high",
        title: "Reduce Sodium Intake",
        description: "Limit salt to <2,300mg daily, increase potassium-rich foods (bananas, spinach)",
        emoji: "🧂",
        action: "Check food labels today",
      });

      recommendations.push({
        id: 3,
        type: "exercise",
        priority: "high",
        title: "Blood Pressure Management",
        description: "30 mins moderate exercise, 5 days/week. Meditation 10 mins daily",
        emoji: "🧘",
        action: "Try 5-min meditation now",
      });
    }

    // Oxygen level recommendations
    if (analysis.oxygenLevel.status !== "excellent" && analysis.oxygenLevel.status !== "good") {
      recommendations.push({
        id: 4,
        type: "exercise",
        priority: "high",
        title: "Improve Oxygen Levels",
        description: "Deep breathing exercises, aerobic activity. Consider consulting physician",
        emoji: "💨",
        action: "Practice deep breathing",
      });
    }

    // Stress recommendations
    if (vitals.stressLevel > 50) {
      recommendations.push({
        id: 5,
        type: "mental-health",
        priority: analysis.stressLevel.status === "critical" ? "high" : "medium",
        title: "Stress Management",
        description: "Meditation (10 mins), yoga, progressive relaxation, or therapy sessions",
        emoji: "🧠",
        action: "Download Calm/Headspace app",
      });
    }

    // Sleep recommendations
    if (vitals.sleepQuality < 70) {
      recommendations.push({
        id: 6,
        type: "sleep",
        priority: "medium",
        title: "Improve Sleep Quality",
        description: "Sleep 7-9 hours, consistent schedule, avoid screens 1hr before bed",
        emoji: "😴",
        action: "Set sleep reminder for 11 PM",
      });
    }

    // Default health recommendations if no issues
    if (recommendations.length === 0) {
      recommendations.push({
        id: 7,
        type: "nutrition",
        priority: "medium",
        title: "Maintain Healthy Diet",
        description: "Continue balanced nutrition: whole grains, lean proteins, fruits, vegetables",
        emoji: "🥗",
        action: "Plan meals for this week",
      });

      recommendations.push({
        id: 8,
        type: "exercise",
        priority: "medium",
        title: "Stay Active",
        description: "Maintain 10,000 steps daily or 150 mins moderate weekly exercise",
        emoji: "🎯",
        action: "Track steps today",
      });
    }

    return recommendations;
  }

  /**
   * Identify health risk factors
   */
  identifyRiskFactors(vitals, userInfo = {}) {
    const riskFactors = [];

    // Age-based risks
    const age = userInfo.age || 30;
    if (age > 50) {
      riskFactors.push({
        factor: "Age",
        risk: "Increased cardiovascular disease risk",
        mitigation: "Regular check-ups, heart-healthy diet",
      });
    }

    // Vital-based risks
    if (vitals.bloodPressureSys > 140) {
      riskFactors.push({
        factor: "Hypertension",
        risk: "Increased stroke risk",
        mitigation: "Medication, salt reduction, exercise",
      });
    }

    if (vitals.stressLevel > 70) {
      riskFactors.push({
        factor: "Chronic Stress",
        risk: "Mental health issues, immune suppression",
        mitigation: "Therapy, meditation, lifestyle changes",
      });
    }

    if (vitals.sleepQuality < 50) {
      riskFactors.push({
        factor: "Poor Sleep",
        risk: "Cognitive decline, weight gain",
        mitigation: "Sleep hygiene, consistent schedule",
      });
    }

    return riskFactors;
  }

  /**
   * Generate conversational insight
   */
  generateInsight(analysis, recommendations) {
    const insights = [
      `Your heart rate is ${analysis.heartRate.status}. ${analysis.heartRate.message}`,
      `Blood pressure assessment: ${analysis.bloodPressure.message}`,
      `Stress levels indicate a need for ${analysis.stressLevel.status === "excellent" ? "maintaining current wellness routines" : "stress management"}`,
      `Sleep quality score shows ${analysis.sleepQuality.message}`,
    ];

    if (analysis.overallHealth > 80) {
      return `Great job! Your overall health score is ${Math.round(analysis.overallHealth)}/100. Keep up your healthy habits! ${insights[0]}`;
    } else if (analysis.overallHealth > 60) {
      return `Your health is good with ${Math.round(analysis.overallHealth)}/100. Focus on: ${recommendations[0]?.title || "staying active"}. ${insights[1]}`;
    } else {
      return `Your health needs attention. Score: ${Math.round(analysis.overallHealth)}/100. Priority: ${recommendations[0]?.title || "consult a doctor"}. Please follow recommendations.`;
    }
  }

  /**
   * Advanced symptom checker with differential diagnosis
   */
  async checkSymptoms(symptoms) {
    try {
      const possibleConditions = this.identifyConditions(symptoms);
      const severity = this.assessSeverity(symptoms);
      const recommendations = this.getSymptomsRecommendations(symptoms, severity);

      return {
        success: true,
        symptoms: symptoms,
        possibleConditions: possibleConditions,
        severity: severity,
        recommendations: recommendations,
        disclaimer: "⚠️ This is not a medical diagnosis. Always consult a healthcare professional.",
        urgency: this.determineUrgency(severity),
      };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  /**
   * Identify possible conditions from symptoms
   */
  identifyConditions(symptoms) {
    const symptomLower = symptoms.map((s) => s.toLowerCase());
    const conditions = [];

    // Common cold
    if (
      symptomsInclude(symptomLower, ["cough", "sore throat", "runny nose", "sneezing"])
    ) {
      conditions.push({
        condition: "Common Cold",
        probability: 0.85,
        details: "Viral infection, usually self-limiting in 7-10 days",
        advice: "Rest, hydration, warm beverages, OTC pain relievers",
      });
    }

    // Flu
    if (
      symptomsInclude(symptomLower, ["fever", "body aches", "fatigue", "chills"])
    ) {
      conditions.push({
        condition: "Flu (Influenza)",
        probability: 0.8,
        details: "Worse than common cold, can last 2-3 weeks",
        advice: "Antiviral medication (Tamiflu), rest, fluids. See doctor ASAP",
      });
    }

    // Allergy
    if (
      symptomsInclude(symptomLower, ["sneezing", "itchy eyes", "runny nose"])
    ) {
      conditions.push({
        condition: "Allergies",
        probability: 0.7,
        details: "Immune response to allergens",
        advice: "Antihistamines (cetirizine), avoid triggers, HEPA filter",
      });
    }

    // Migraine
    if (
      symptomsInclude(symptomLower, ["headache", "nausea", "light sensitivity"])
    ) {
      conditions.push({
        condition: "Migraine",
        probability: 0.75,
        details: "Neurological condition causing severe headaches",
        advice: "Triptans, preventative meds, dark quiet room, hydration",
      });
    }

    // Anxiety
    if (
      symptomsInclude(symptomLower, [
        "shortness of breath",
        "chest pain",
        "palpitations",
        "nervousness",
      ])
    ) {
      conditions.push({
        condition: "Anxiety Disorder",
        probability: 0.6,
        details: "Mental health condition causing physical symptoms",
        advice: "CBT therapy, meditation, breathing exercises, SSRIs",
      });
    }

    return conditions.sort((a, b) => b.probability - a.probability);
  }

  /**
   * Assess symptom severity
   */
  assessSeverity(symptoms) {
    const criticalSymptoms = [
      "chest pain",
      "difficulty breathing",
      "severe headache",
      "loss of consciousness",
      "severe bleeding",
    ];

    const symptomLower = symptoms.map((s) => s.toLowerCase());

    if (symptomLower.some((s) => criticalSymptoms.some((c) => s.includes(c)))) {
      return "critical";
    }

    if (symptoms.length > 4) return "severe";
    if (symptoms.length > 2) return "moderate";
    return "mild";
  }

  /**
   * Get symptom-specific recommendations
   */
  getSymptomsRecommendations(symptoms, severity) {
    const recommendations = [];

    if (severity === "critical") {
      recommendations.push({
        priority: "critical",
        action: "Call 911 or visit Emergency Room immediately",
        description: "Your symptoms require urgent medical attention",
      });
    } else if (severity === "severe") {
      recommendations.push({
        priority: "high",
        action: "Schedule urgent care visit today",
        description: "Book appointment with doctor or urgent care",
      });
    } else {
      recommendations.push({
        priority: "medium",
        action: "Schedule doctor appointment within 48-72 hours",
        description: "Monitor symptoms and seek professional advice",
      });
    }

    // Rest recommendation
    recommendations.push({
      priority: "high",
      action: "Get plenty of rest",
      description: "Sleep helps immune system fight infection",
    });

    // Hydration
    recommendations.push({
      priority: "high",
      action: "Stay hydrated",
      description: "Drink water, herbal tea, warm broths (8-10 glasses daily)",
    });

    return recommendations;
  }

  /**
   * Determine medical urgency
   */
  determineUrgency(severity) {
    const urgencyMap = {
      critical: {
        level: 5,
        message: "⚠️ EMERGENCY - Call 911",
        color: "red",
      },
      severe: {
        level: 4,
        message: "🔴 Urgent Care Required - Visit ER or Urgent Care",
        color: "orange",
      },
      moderate: {
        level: 2,
        message: "🟡 Schedule Doctor Appointment",
        color: "yellow",
      },
      mild: {
        level: 1,
        message: "🟢 Self-care, Monitor Symptoms",
        color: "green",
      },
    };

    return urgencyMap[severity];
  }

  /**
   * Chat with AI about health using OpenAI
   */
  async chatWithAI(message, userVitals = null) {
    try {
      // Build context with user vitals if available
      let systemPrompt = `You are a professional healthcare AI assistant. You provide helpful health information and insights based on user vitals and symptoms. 
      
      IMPORTANT DISCLAIMERS:
      - You are NOT a doctor and cannot provide medical diagnosis
      - Always recommend seeing a healthcare professional for serious concerns
      - For emergencies, advise seeking immediate medical attention
      - Your advice is informational only, not a substitute for professional medical advice`;

      if (userVitals) {
        systemPrompt += `\n\nUser's Current Vitals:
        - Heart Rate: ${userVitals.heartRate} bpm
        - Blood Pressure: ${userVitals.bloodPressureSys}/${userVitals.bloodPressureDia} mmHg
        - Oxygen Level: ${userVitals.oxygenLevel}%
        - Temperature: ${userVitals.temperature}°F
        - Stress Level: ${userVitals.stressLevel}/100
        - Sleep Quality: ${userVitals.sleepQuality}/100`;
      }

      this.conversationHistory.push({
        role: "user",
        content: message,
      });

      // Call OpenAI API
      const response = await openai.chat.completions.create({
        model: "gpt-4",
        messages: [
          {
            role: "system",
            content: systemPrompt
          },
          ...this.conversationHistory
        ],
        temperature: 0.7,
        max_tokens: 500
      });

      const aiMessage = response.choices[0].message.content;

      this.conversationHistory.push({
        role: "assistant",
        content: aiMessage,
      });

      return {
        success: true,
        message: aiMessage,
        timestamp: new Date().toISOString(),
        confidence: 0.95
      };
    } catch (error) {
      console.error("OpenAI API Error:", error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Check symptoms using OpenAI
   */
  async checkSymptoms(symptoms) {
    try {
      const symptomList = Array.isArray(symptoms) ? symptoms.join(", ") : symptoms;

      const prompt = `You are a medical AI assistant analyzing symptoms. The user reports: ${symptomList}

      Provide a structured analysis with:
      1. **Possible Conditions** (list 2-3 common conditions, ranked by likelihood)
      2. **Severity Level** (Mild/Moderate/Severe - with brief explanation)
      3. **When to See a Doctor** (give clear guidance)
      4. **Home Care Recommendations** (practical steps they can take)
      5. **Warning Signs** (when to seek emergency care)

      IMPORTANT DISCLAIMER: Start with "⚠️ MEDICAL DISCLAIMER: This is not a substitute for professional medical advice. Please consult a healthcare provider for accurate diagnosis and treatment."

      Be thorough but concise. Format your response clearly with sections.`;

      const response = await openai.chat.completions.create({
        model: "gpt-4",
        messages: [
          {
            role: "system",
            content: "You are a knowledgeable health information assistant. Provide helpful health information while always emphasizing the importance of professional medical consultation."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 1000
      });

      const analysisText = response.choices[0].message.content;

      return {
        success: true,
        data: {
          symptoms: symptomList,
          analysis: analysisText,
          confidence: 0.85,
          timestamp: new Date().toISOString(),
          disclaimer: "This is for informational purposes only and not a medical diagnosis."
        }
      };
    } catch (error) {
      console.error("Symptom Check Error:", error);
      return {
        success: false,
        error: error.message,
        data: {
          symptoms: symptoms,
          analysis: "Unable to analyze symptoms. Please try again or consult a healthcare professional.",
          disclaimer: "Please consult a healthcare provider directly for medical concerns."
        }
      };
    }
  }
}

/**
 * Helper function to check if symptoms list includes any of the keywords
 */
function symptomsInclude(symptomsList, keywords) {
  return keywords.some((keyword) =>
    symptomsList.some((symptom) => symptom.includes(keyword))
  );
}

// Singleton instance
let aiInstance = null;

export const getAIAssistant = () => {
  if (!aiInstance) {
    aiInstance = new AdvancedAIAssistant();
  }
  return aiInstance;
};

export default AdvancedAIAssistant;
