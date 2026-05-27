import "./index.css";
import { useState } from "react";

function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [activePage, setActivePage] = useState("dashboard");

  const [selectedCard, setSelectedCard] = useState(null);

  const [showRecommendation, setShowRecommendation] = useState(false);

  const [showMoreShopping, setShowMoreShopping] = useState(false);

  const [message, setMessage] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [chatMessages, setChatMessages] = useState([
    {
      type: "bot",
      text:
        "🌱 Welcome to EcoPulse AI Assistant. Ask me anything about sustainability."
    }
  ]);

  const aiResponses = {

    travel:
      "🚆 Metro and trains reduce emissions by 68% while remaining affordable and fast.",

    plastic:
      "♻ Reusable products can save over 200 plastic bottles yearly.",

    food:
      "🥗 Plant-based and local foods create significantly lower emissions.",

    shopping:
      "🛍 EcoPulse recommends biodegradable and reusable products.",

    climate:
      "🌍 Climate change can be reduced through sustainable transportation and clean energy.",

    electricity:
      "⚡ LED lighting and efficient appliances reduce electricity usage.",

    water:
      "💧 Smart water usage conserves thousands of liters yearly.",

    default:
      "🌱 EcoPulse AI recommends balancing sustainability and convenience intelligently."
  };

  const handleSend = () => {

    if (message.trim() === "") return;

    const userMessage = {
      type: "user",
      text: message
    };

    let lower = message.toLowerCase();

    let botReply = aiResponses.default;

    Object.keys(aiResponses).forEach((key) => {

      if (lower.includes(key)) {
        botReply = aiResponses[key];
      }

    });

    const botMessage = {
      type: "bot",
      text: botReply
    };

    setChatMessages([
      ...chatMessages,
      userMessage,
      botMessage
    ]);

    setMessage("");
  };

  const sections = {

    travel: [

      {
        title: "Metro",
        value: "68% Greener",
        icon: "🚆",
        info:
          "Metro reduces traffic emissions significantly."
      },

      {
        title: "Bicycle",
        value: "0 CO₂",
        icon: "🚲",
        info:
          "Zero-emission transportation."
      },

      {
        title: "Electric Cab",
        value: "Low Impact",
        icon: "🚕",
        info:
          "Electric mobility reduces pollution."
      }

    ],

    food: [

      {
        title: "Organic Bowl",
        value: "Eco 92",
        icon: "🥗",
        info:
          "Organic meals reduce environmental impact."
      },

      {
        title: "Plant Protein",
        value: "Low Carbon",
        icon: "🌿",
        info:
          "Plant proteins produce lower emissions."
      },

      {
        title: "Local Produce",
        value: "Fresh",
        icon: "🍅",
        info:
          "Local foods reduce transport emissions."
      }

    ],

    shopping: [

      {
        title: "Reusable Bottle",
        value: "Eco 95",
        icon: "🍼",
        info:
          "Reusable products reduce plastic waste."
      },

      {
        title: "Organic Fashion",
        value: "Low Waste",
        icon: "👕",
        info:
          "Sustainable fashion lowers impact."
      },

      {
        title: "Bamboo Kit",
        value: "Plastic Free",
        icon: "🪥",
        info:
          "Biodegradable alternatives eliminate waste."
      }

    ]

  };

  if (!isLoggedIn) {

    return (

      <div className="login-page">

        <div className="login-blob blobA"></div>
        <div className="login-blob blobB"></div>
        <div className="login-blob blobC"></div>

        <div className="login-card">

          <h1>
            EcoPulse AI
          </h1>

          <p>
            Smart Sustainable Decision Intelligence
          </p>

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

          <div className="forgot">
            Forgot Password?
          </div>

          <button
            className="login-btn"
            onClick={() => setIsLoggedIn(true)}
          >
            Login
          </button>

          <button
            className="google-btn"
            onClick={() => setIsLoggedIn(true)}
          >
            Continue with Google
          </button>

          <div className="signup-text">
            Don't have an account?
            <span>
              Sign Up
            </span>
          </div>

        </div>

      </div>

    );

  }

  return (

    <div className="app">

      <div className="blob blob1"></div>
      <div className="blob blob2"></div>
      <div className="blob blob3"></div>

      {/* SIDEBAR */}

      <div className="sidebar">

        <h1 className="logo">
          EcoPulse AI
        </h1>

        <div className="nav-links">

          <button onClick={() => setActivePage("dashboard")}>
            🏠 Dashboard
          </button>

          <button onClick={() => setActivePage("travel")}>
            🚆 Travel
          </button>

          <button onClick={() => setActivePage("food")}>
            🥗 Food
          </button>

          <button onClick={() => setActivePage("shopping")}>
            🛍 Shopping
          </button>

          <button onClick={() => setActivePage("rewards")}>
            🏆 Rewards
          </button>

          <button onClick={() => setActivePage("assistant")}>
            🤖 AI Assistant
          </button>

        </div>

      </div>

      {/* MAIN */}

      <div className="main">

        {/* DASHBOARD */}

        {activePage === "dashboard" && (

          <>

            <div className="hero-section">

              <div>

                <h1>
                  AI Sustainability Dashboard
                </h1>

                <p>
                  Real-time eco intelligence and sustainability analytics.
                </p>

              </div>

              <button
                className="hero-btn"
                onClick={() =>
                  setShowRecommendation(true)
                }
              >
                ⚡ AI Recommendation
              </button>

            </div>

            <div className="chart-grid">

              <div className="chart-card">

                <h2>
                  🌍 Carbon Reduction
                </h2>

                <div className="bar-group">

                  <div className="bar blue"></div>
                  <div className="bar purple"></div>
                  <div className="bar pink"></div>
                  <div className="bar cyan"></div>

                </div>

              </div>

              <div className="chart-card">

                <h2>
                  ⚡ Sustainability Progress
                </h2>

                <div className="circle-progress">

                  <div className="circle-inner">
                    82%
                  </div>

                </div>

              </div>

            </div>

            <div className="dashboard-stats">

              <div className="stat-box">
                <h2>🔥 87%</h2>
                <p>Energy Optimization</p>
              </div>

              <div className="stat-box">
                <h2>🌍 124kg</h2>
                <p>Carbon Reduction</p>
              </div>

              <div className="stat-box">
                <h2>⚡ 58</h2>
                <p>Smart AI Decisions</p>
              </div>

              <div className="stat-box">
                <h2>🌱 92</h2>
                <p>Sustainability Score</p>
              </div>

            </div>

          </>

        )}

        {/* TRAVEL / FOOD / SHOPPING */}

        {(activePage === "travel" ||
          activePage === "food" ||
          activePage === "shopping") && (

          <>

            <div className="hero-section">

              <div>

                <h1>

                  {activePage === "travel" &&
                    "Smart Travel Intelligence"}

                  {activePage === "food" &&
                    "AI Food Intelligence"}

                  {activePage === "shopping" &&
                    "Smart Sustainable Shopping"}

                </h1>

              </div>

            </div>

            <div className="card-grid">

              {sections[activePage].map((card, index) => (

                <div
                  className="premium-card"
                  key={index}
                >

                  <div className="card-icon">
                    {card.icon}
                  </div>

                  <h2>{card.title}</h2>

                  <h3>{card.value}</h3>

                  <p>
                    {card.info}
                  </p>

                  <button
                    className="card-btn"
                    onClick={() =>
                      setSelectedCard(card)
                    }
                  >
                    Explore More →
                  </button>

                </div>

              ))}

            </div>

          </>

        )}

        {/* REWARDS */}

        {activePage === "rewards" && (

          <div className="rewards-page">

            <div className="hero-section">

              <div>

                <h1>
                  Eco Rewards
                </h1>

                <p>
                  Earn rewards and badges for sustainable actions.
                </p>

              </div>

            </div>

            <div className="rewards-grid">

              <div className="reward-card">

                <h2>
                  🌱 Eco Points
                </h2>

                <h1>
                  12,580
                </h1>

                <div className="progress-bar">

                  <div className="progress-fill"></div>

                </div>

                <p>
                  82% to next level
                </p>

              </div>

              <div className="reward-card">

                <h2>
                  🌍 CO₂ Saved
                </h2>

                <h1>
                  124kg
                </h1>

                <p>
                  Equivalent to planting 8 trees 🌳
                </p>

              </div>

              <div className="reward-card">

                <h2>
                  🏆 Badges
                </h2>

                <h1>
                  14
                </h1>

                <p>
                  Green Traveler • Eco Shopper
                </p>

              </div>

            </div>

            {/* REWARD BOTTOM */}

            <div className="reward-bottom-grid">

              <div className="reward-large-card glow-card">

                <h2>
                  🔥 Weekly Eco Streak
                </h2>

                <div className="streak-number">
                  27 Days
                </div>

                <p>
                  You maintained sustainable habits continuously.
                </p>

                <div className="mini-stats">

                  <div className="mini-box">
                    🌱 240 Actions
                  </div>

                  <div className="mini-box">
                    ⚡ 18 AI Tips
                  </div>

                  <div className="mini-box">
                    🌍 34kg Saved
                  </div>

                </div>

                <div className="animated-line">

                  <div className="line-fill"></div>

                </div>

              </div>

              <div className="reward-large-card glow-card">

                <h2>
                  🎁 Redeem Rewards
                </h2>

                <div className="reward-tags">

                  <span
                    onClick={() =>
                      setSelectedCard({
                        title:"Free Metro Pass",
                        value:"Travel Reward",
                        icon:"🚆",
                        info:
                        "Redeem eco points for unlimited metro access."
                      })
                    }
                  >
                    Free Metro Pass
                  </span>

                  <span
                    onClick={() =>
                      setSelectedCard({
                        title:"Eco Bottle",
                        value:"Reusable Product",
                        icon:"🍼",
                        info:
                        "Reusable smart eco bottle."
                      })
                    }
                  >
                    Eco Bottle
                  </span>

                  <span
                    onClick={() =>
                      setSelectedCard({
                        title:"Green Coupons",
                        value:"Discount Reward",
                        icon:"🎫",
                        info:
                        "Get sustainable shopping discounts."
                      })
                    }
                  >
                    Green Coupons
                  </span>

                  <span
                    onClick={() =>
                      setSelectedCard({
                        title:"Tree Plantation",
                        value:"Eco Mission",
                        icon:"🌳",
                        info:
                        "EcoPulse plants trees using your reward points."
                      })
                    }
                  >
                    Tree Plantation
                  </span>

                </div>

                <div className="reward-extra-grid">

                  <div className="reward-small-card">
                    🌍 Global Rank
                    <h3>#142</h3>
                  </div>

                  <div className="reward-small-card">
                    ⚡ AI Level
                    <h3>Eco Pro</h3>
                  </div>

                  <div className="reward-small-card">
                    🏆 Achievements
                    <h3>27 Badges</h3>
                  </div>

                </div>

              </div>

            </div>

          </div>

        )}

        {/* AI ASSISTANT */}

        {activePage === "assistant" && (

          <div className="assistant-page">

            <div className="hero-section">

              <div>

                <h1>
                  EcoPulse AI Assistant
                </h1>

                <p>
                  Intelligent sustainability chatbot powered by AI.
                </p>

              </div>

            </div>

            <div className="chat-container">

              <div className="chat-box">

                {chatMessages.map((msg, index) => (

                  <div
                    key={index}
                    className={
                      msg.type === "user"
                        ? "user-message"
                        : "bot-message"
                    }
                  >

                    {msg.text}

                  </div>

                ))}

              </div>

              <div className="chat-input">

                <input
                  type="text"
                  placeholder="Ask EcoPulse AI..."
                  value={message}
                  onChange={(e) =>
                    setMessage(e.target.value)
                  }

                  onKeyDown={(e) => {

                    if (e.key === "Enter") {
                      handleSend();
                    }

                  }}
                />

                <button onClick={handleSend}>
                  Send
                </button>

              </div>

            </div>

          </div>

        )}

        {/* POPUP */}

        {selectedCard && (

          <div className="popup-overlay">

            <div className="popup-card">

              <h1>
                {selectedCard.icon}
                {" "}
                {selectedCard.title}
              </h1>

              <h2>
                {selectedCard.value}
              </h2>

              <p>
                {selectedCard.info}
              </p>

              <button
                onClick={() =>
                  setSelectedCard(null)
                }
              >
                Close
              </button>

            </div>

          </div>

        )}

        {/* AI RECOMMENDATION */}

        {showRecommendation && (

          <div className="popup-overlay">

            <div className="popup-card">

              <h1>
                ⚡ AI Smart Recommendation
              </h1>

              <h2>
                Best Sustainable Choice
              </h2>

              <p>
                EcoPulse AI recommends using metro transport today.
              </p>

              <button
                onClick={() =>
                  setShowRecommendation(false)
                }
              >
                Close
              </button>

            </div>

          </div>

        )}

      </div>

    </div>

  );

}

export default App;