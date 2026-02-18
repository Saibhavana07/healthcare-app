/**
 * Healthcare App - Simplified Local API
 * No external API integration - uses local mock data only
 */

// ============ MOCK DATA GENERATOR ============
const generateMockVitals = () => ({
  heartRate: Math.floor(60 + Math.random() * 40),
  bloodPressureSys: Math.floor(110 + Math.random() * 30),
  bloodPressureDia: Math.floor(70 + Math.random() * 20),
  oxygenLevel: Math.floor(95 + Math.random() * 5),
  temperature: (36.5 + Math.random() * 1).toFixed(1),
  steps: Math.floor(5000 + Math.random() * 10000),
  caloriesBurned: Math.floor(1500 + Math.random() * 1500),
  waterIntake: Math.floor(6 + Math.random() * 4),
  sleepQuality: Math.floor(6 + Math.random() * 3),
  timestamp: new Date().toISOString(),
})

// ============ HEALTH DATA API ============
export const healthAPI = {
  // Get vital signs
  getVitals: async (userId) => {
    try {
      return {
        success: true,
        data: generateMockVitals(),
      };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Get health history
  getHealthHistory: async (userId, days = 7) => {
    try {
      const data = [];
      for (let i = days; i > 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        data.push({
          date: date.toISOString().split("T")[0],
          heartRate: Math.floor(60 + Math.random() * 40),
          steps: Math.floor(5000 + Math.random() * 10000),
          caloriesBurned: Math.floor(1500 + Math.random() * 1500),
          sleepQuality: Math.floor(6 + Math.random() * 3),
        });
      }
      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Get health status
  getHealthStatus: async () => {
    return {
      success: true,
      data: {
        status: "Good",
        score: 78,
        message: "Your health metrics are looking good!",
      },
    };
  },

  // Log health data
  logData: async (userId, data) => {
    try {
      console.log("Logging health data:", data);
      return { success: true, message: "Data logged successfully" };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },
}

// ============ AI API (SIMPLIFIED - NO EXTERNAL AI) ============
export const aiAPI = {
  // Get basic health recommendations
  getRecommendations: async (userId) => {
    return {
      success: true,
      data: [
        { id: 1, title: "Increase Activity", description: "You've been sedentary. Try a 30-min walk today." },
        { id: 2, title: "Stay Hydrated", description: "Drink 8 glasses of water daily." },
        { id: 3, title: "Improve Sleep", description: "Maintain a consistent sleep schedule." },
      ],
    };
  },

  // Get health insights
  getInsights: async (userId) => {
    try {
      return {
        success: true,
        data: {
          insights: [
            "💓 Keep your heart healthy with regular cardio",
            "🩸 Blood pressure is within normal range",
            "💨 Oxygen levels are optimal",
            "🌡️ Temperature readings are normal",
            "🧠 Stress levels are manageable",
            "😴 Get more consistent sleep schedule",
          ],
          score: Math.floor(60 + Math.random() * 35),
          trend: "improving",
          recommendations: [
            { title: "Increase Water Intake", description: "Drink more water daily for better hydration" },
            { title: "Regular Exercise", description: "Aim for 30 minutes of daily physical activity" },
            { title: "Better Sleep", description: "Get at least 7-8 hours of quality sleep" },
          ],
        },
      };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Simple symptom checker
  checkSymptoms: async (symptoms) => {
    return {
      success: true,
      data: {
        symptoms: symptoms,
        message: "Please consult a healthcare professional for accurate diagnosis.",
        possibilities: [
          { condition: "Common Cold", probability: 0.35 },
          { condition: "Allergies", probability: 0.25 },
          { condition: "Other", probability: 0.4 },
        ],
        warning: "⚠️ This is not a medical diagnosis.",
      },
    };
  },

  // Simple chat response
  chatWithAI: async (message) => {
    try {
      const responses = [
        "I'm here to help with your health. Remember to stay active and hydrated.",
        "That's a great question! Regular exercise helps maintain good health.",
        "Your wellness journey is important. Keep tracking your progress!",
        "I suggest monitoring your vitals regularly for better health insights.",
        "A balanced diet and exercise are key to good health.",
      ];
      
      return {
        success: true,
        data: {
          message: responses[Math.floor(Math.random() * responses.length)],
          timestamp: new Date().toISOString(),
        },
      };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },
}

// ============ OTHER APIs (SIMPLIFIED) ============
export const newsAPI = {
  getHealthNews: async (limit = 5) => {
    const newsItems = [
      { id: 1, title: "Exercise Daily for Better Health", date: "2024-02-17", category: "Fitness", emoji: "🏃" },
      { id: 2, title: "Nutrition Tips for Healthy Living", date: "2024-02-16", category: "Nutrition", emoji: "🥗" },
      { id: 3, title: "Sleep Importance in Health", date: "2024-02-15", category: "Wellness", emoji: "😴" },
    ];
    return { success: true, data: newsItems.slice(0, limit) };
  },
};

export const weatherAPI = {
  getWeatherTips: async () => {
    const tips = {
      sunny: ["Apply SPF 30+ sunscreen", "Stay hydrated", "Exercise in morning/evening"],
      rainy: ["Indoor exercises recommended", "Stay dry", "Increase vitamin C"],
      cold: ["Dress in layers", "Stay active", "Eat warm foods"],
    };
    const weatherTypes = Object.keys(tips);
    const randomWeather = weatherTypes[Math.floor(Math.random() * weatherTypes.length)];
    return {
      success: true,
      data: {
        weather: randomWeather,
        tips: tips[randomWeather],
      },
    };
  },
};

export const symptomAPI = {
  checkSymptoms: async (symptoms) => {
    return {
      success: true,
      data: {
        symptoms: symptoms,
        message: "Please consult a healthcare professional for accurate diagnosis.",
        warning: "⚠️ This is not a medical diagnosis.",
      },
    };
  },
}


// ============ USER AUTH API ============
export const authAPI = {
  // Login
  login: async (email, password) => {
    try {
      const users = JSON.parse(localStorage.getItem("healthcareUsers") || "[]");
      const user = users.find((u) => u.email === email);

      if (!user) {
        if (email === "demo@healthcare.com" && password === "demo123") {
          const token = "auth_token_" + Date.now();
          return {
            success: true,
            token: token,
            user: {
              id: "demo_user_123",
              name: "Demo User",
              email: "demo@healthcare.com",
              phone: "+1 (555) 123-4567",
              age: 28,
              bloodGroup: "O+",
            },
          };
        }
        return {
          success: false,
          message: "Email or password is incorrect",
        };
      }

      if (user.password !== password) {
        return {
          success: false,
          message: "Email or password is incorrect",
        };
      }

      const token = "auth_token_" + Date.now();
      return {
        success: true,
        token: token,
        user: {
          id: user.id,
          name: user.fullName,
          email: user.email,
          phone: user.phone,
          age: user.age,
          bloodGroup: user.bloodGroup,
        },
      };
    } catch (error) {
      return {
        success: false,
        message: error.message || "Login failed",
      };
    }
  },

  // Register
  register: async (fullName, email, password, phone, age, bloodGroup) => {
    try {
      const users = JSON.parse(localStorage.getItem("healthcareUsers") || "[]");

      if (users.some((u) => u.email === email)) {
        return {
          success: false,
          message: "Email is already registered",
        };
      }

      const newUser = {
        id: "user_" + Date.now(),
        fullName: fullName,
        email: email,
        password: password,
        phone: phone,
        age: parseInt(age),
        bloodGroup: bloodGroup,
        createdAt: new Date().toISOString(),
      };

      users.push(newUser);
      localStorage.setItem("healthcareUsers", JSON.stringify(users));

      return {
        success: true,
        message: "Account created successfully",
        userId: newUser.id,
      };
    } catch (error) {
      return {
        success: false,
        message: error.message || "Registration failed",
      };
    }
  },

  // Logout
  logout: async () => {
    try {
      localStorage.removeItem("authToken");
      localStorage.removeItem("userId");
      localStorage.removeItem("userName");
      localStorage.removeItem("userEmail");

      return {
        success: true,
        message: "Logged out successfully",
      };
    } catch (error) {
      return {
        success: false,
        message: error.message || "Logout failed",
      };
    }
  },
}
