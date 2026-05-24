import "./index.css";
import { useState } from "react";

function App() {

  const [activePage, setActivePage] = useState("dashboard");
  const [showRewards, setShowRewards] = useState(false);
  const [message, setMessage] = useState("");

const [chatMessages, setChatMessages] = useState([
  {
    type: "bot",
    text: "🌱 Hello! I’m EcoPulse AI. Ask me anything about sustainability!"
  }
]);

const handleSend = () => {

  if (message.trim() === "") return;

  const userMessage = {
    type: "user",
    text: message
  };

  let botReply = "";

  if (message.toLowerCase().includes("plastic")) {

    botReply =
      "♻ Try reusable bottles, cloth bags and bamboo products.";

  } else if (message.toLowerCase().includes("travel")) {

    botReply =
      "🚆 Trains and buses are more eco-friendly than flights.";

  } else if (message.toLowerCase().includes("food")) {

    botReply =
      "🥗 Plant-based and local foods have lower carbon impact.";

  } else if (message.toLowerCase().includes("shopping")) {

    botReply =
      "🛍 Choose reusable and biodegradable products whenever possible.";

  } else {

    botReply =
      "🌍 EcoPulse AI recommends sustainable choices for a greener future!";
  }

  const botMessage = {
    type: "bot",
    text: botReply
  };

  setChatMessages([...chatMessages, userMessage, botMessage]);

  setMessage("");
};
  return (

    <div className="app">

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
            ✈️ Travel
          </button>

          <button onClick={() => setActivePage("food")}>
            🥗 Food
          </button>

          <button onClick={() => setActivePage("shopping")}>
            🛍 Shopping
          </button>

          <button
            onClick={() => {
              setActivePage("rewards");
              setShowRewards(false);
            }}
          >
            🏆 Rewards
          </button>
         <button onClick={() => setActivePage("assistant")}>
  🤖 AI Assistant
</button>
        </div>

      </div>

      {/* MAIN */}

      <div className="main-content">

        {/* ================= DASHBOARD ================= */}

        {activePage === "dashboard" && (

          <>

            <h1 className="dashboard-title">
              Dashboard
            </h1>

            <div className="stats">

              <p>🌱 Eco Score: 72</p>

              <p>🪙 Eco Coins: 1,250</p>

              <p>🌳 Trees Protected: 3</p>

            </div>

            <div className="trend-card">

              <div className="trend-header">

                <div>

                  <h2>ECO SCORE TREND</h2>

                  <p>Your progress over time</p>

                </div>

                <div className="month-box">

                  <h3>This Month</h3>

                  <span>72 🍃</span>

                  <p>+8 from last month</p>

                </div>

              </div>

              <div className="graph">

                <div className="line"></div>

                <div className="dot dot1"></div>
                <div className="dot dot2"></div>
                <div className="dot dot3"></div>
                <div className="dot dot4"></div>
                <div className="dot dot5"></div>
                <div className="dot dot6"></div>

                <div className="months">

                  <span>Apr</span>
                  <span>May</span>
                  <span>Jun</span>
                  <span>Jul</span>
                  <span>Aug</span>
                  <span>Sep</span>

                </div>

              </div>

            </div>

          </>

        )}

        {/* ================= TRAVEL ================= */}

        {activePage === "travel" && (

          <div className="travel-card">

            <div className="travel-header">

              <div>

                <h2>✈️ TRAVEL</h2>

                <p>Choose low-impact ways to go</p>

              </div>

              <div className="travel-logo">
                🌿
              </div>

            </div>

            <div className="transport-tabs">

              <button>🚕 Cab</button>
              <button>✈️ Flight</button>
              <button>🚆 Train</button>
              <button>🚌 Bus</button>
              <button>🚲 Bicycle</button>

            </div>

            <div className="travel-option">

              <div className="travel-top">

                <span>🚆 Train</span>

                <span>12 kg CO₂</span>

              </div>

              <div className="progress-bar">
                <div className="progress green"></div>
              </div>

              <p className="best-choice">
                Best choice 🍃
              </p>

            </div>

            <div className="travel-option">

              <div className="travel-top">

                <span>🚌 Bus</span>

                <span>18 kg CO₂</span>

              </div>

              <div className="progress-bar">
                <div className="progress lightgreen"></div>
              </div>

            </div>

            <div className="travel-option">

              <div className="travel-top">

                <span>🚕 Cab</span>

                <span>42 kg CO₂</span>

              </div>

              <div className="progress-bar">
                <div className="progress orange"></div>
              </div>

            </div>

            <div className="travel-option">

              <div className="travel-top">

                <span>✈️ Flight</span>

                <span>320 kg CO₂</span>

              </div>

              <div className="progress-bar">
                <div className="progress red"></div>
              </div>

            </div>

            <div className="ai-tip">

              🌱 AI Tip:
              Taking the train saves you
              30 kg CO₂ compared to driving!

            </div>

          </div>

        )}

        {/* ================= FOOD ================= */}

        {activePage === "food" && (

          <div className="food-card">

            <div className="food-header">

              <div>

                <h2>
                  🛒 AI FOOD SHOPPING ASSISTANT
                </h2>

                <p>
                  Smart picks for you and the planet
                </p>

              </div>

            </div>

            <div className="delivery-buttons">

              <button>🌱 Eco Delivery</button>

              <button>⚡ Fast Delivery</button>

              <button>🚴 Bicycle Delivery</button>

            </div>

            <div className="food-item">

              <img
                src="https://cdn-icons-png.flaticon.com/512/3082/3082037.png"
                alt=""
              />

              <div className="food-info">

                <h3>Organic Oats</h3>

                <p>
                  Local • Organic • Low Impact
                </p>

              </div>

              <div className="eco-score">
                <span>88 🍃</span>
              </div>

            </div>

            <div className="food-item">

              <img
                src="https://cdn-icons-png.flaticon.com/512/590/590685.png"
                alt=""
              />

              <div className="food-info">

                <h3>Cherry Tomatoes</h3>

                <p>
                  Local • Seasonal
                </p>

              </div>

              <div className="eco-score">
                <span>85 🍃</span>
              </div>

            </div>

            <div className="food-item">

              <img
                src="https://cdn-icons-png.flaticon.com/512/3050/3050158.png"
                alt=""
              />

              <div className="food-info">

                <h3>Oat Milk</h3>

                <p>
                  Plant-based • Low Impact
                </p>

              </div>

              <div className="eco-score">
                <span>82 🍃</span>
              </div>

            </div>

            <div className="basket-impact">

              🌍 Basket Impact:
              <span> Low</span>

              <p>
                You're making a great eco-friendly choice!
              </p>

            </div>

          </div>

        )}

        {/* ================= SHOPPING ================= */}

        {activePage === "shopping" && (

          <div className="shopping-page">

            <div className="shopping-header-new">

              <div>

                <h1>
                  🛍 AI SMART SHOPPING
                </h1>

                <p>
                  Eco-friendly products picked by AI
                </p>

              </div>

              <div className="leaf-icon">
                🌿
              </div>

            </div>

            <div className="category-buttons">

              <button>👕 Fashion</button>

              <button>💻 Electronics</button>

              <button>🧴 Beauty</button>

              <button>🏠 Home</button>

            </div>

            <div className="shopping-product">

              <div className="shopping-left-side">

                <div className="shopping-image">
                  🍼
                </div>

                <div className="shopping-product-info">

                  <h2>Reusable Water Bottle</h2>

                  <p>
                    Stainless steel • Eco friendly • Reusable
                  </p>

                </div>

              </div>

              <div className="eco-box">
                92 🍃
              </div>

            </div>

            <div className="shopping-product">

              <div className="shopping-left-side">

                <div className="shopping-image">
                  👕
                </div>

                <div className="shopping-product-info">

                  <h2>Organic Cotton T-Shirt</h2>

                  <p>
                    Sustainable fabric • Low carbon footprint
                  </p>

                </div>

              </div>

              <div className="eco-box">
                88 🍃
              </div>

            </div>

            <div className="shopping-product">

              <div className="shopping-left-side">

                <div className="shopping-image">
                  🪥
                </div>

                <div className="shopping-product-info">

                  <h2>Bamboo Toothbrush</h2>

                  <p>
                    Biodegradable • Plastic free
                  </p>

                </div>

              </div>

              <div className="eco-box">
                95 🍃
              </div>

            </div>

            <div className="shopping-ai-box">

              🤖 AI Recommendation:
              Choose reusable products to reduce yearly
              plastic waste by 70%.

            </div>

          </div>

        )}

        {/* ================= REWARDS ================= */}

        {activePage === "rewards" && (

          <>

            {!showRewards && (

              <div className="rewards-home">

                <div className="rewards-home-left">

                  <div className="big-gift">
                    🎁
                  </div>

                  <h1>
                    Good choices
                    deserve great
                    rewards.
                  </h1>

                  <p>
                    Earn points for every sustainable
                    choice and redeem them for exciting
                    rewards.
                  </p>

                  <button
                    className="explore-btn"
                    onClick={() => setShowRewards(true)}
                  >
                    Explore Rewards
                  </button>

                </div>

                {/* RIGHT SIDE */}

                <div className="rewards-preview">

                  <div className="floating-card preview1">

                    <div className="preview-icon">
                      🌱
                    </div>

                    <div>

                      <h3>Eco Actions</h3>

                      <p>
                        Complete eco challenges
                      </p>

                    </div>

                  </div>

                  <div className="floating-card preview2">

                    <div className="preview-icon">
                      🛍
                    </div>

                    <div>

                      <h3>Shop Sustainable</h3>

                      <p>
                        Earn points while shopping
                      </p>

                    </div>

                  </div>

                  <div className="floating-card preview3">

                    <div className="preview-icon">
                      🌍
                    </div>

                    <div>

                      <h3>Save The Planet</h3>

                      <p>
                        Reduce carbon footprint
                      </p>

                    </div>

                  </div>

                </div>

              </div>

            )}

            {showRewards && (

              <div className="rewards-page">

                <div className="rewards-header">

                  <div className="rewards-title">

                    <div className="gift-icon">
                      🎁
                    </div>

                    <div>

                      <h1>Rewards</h1>

                      <p>
                        Earn points, unlock rewards,
                        make a bigger impact
                      </p>

                    </div>

                  </div>

                  <button
                    className="close-rewards"
                    onClick={() => setShowRewards(false)}
                  >
                    ✕
                  </button>

                </div>

                <div className="rewards-main-grid">

                  {/* LEFT */}

                  <div className="rewards-left">

                    <div className="rewards-top-grid">

                      <div className="reward-box">

                        <h3>Your Points</h3>

                        <h1>1250 🍃</h1>

                        <p>
                          Keep shopping sustainably
                          to earn more!
                        </p>

                      </div>

                      <div className="reward-box">

                        <h3>Next Milestone</h3>

                        <h2>1750 points</h2>

                        <div className="milestone-bar">

                          <div className="milestone-progress"></div>

                        </div>

                        <p>
                          500 points to go!
                        </p>

                      </div>

                    </div>

                    {/* EARN */}

                    <div className="earn-section">

                      <h2>
                        Ways to Earn Points
                      </h2>

                      <div className="earn-grid">

                        <div className="earn-card">

                          <div className="earn-icon">
                            🛍
                          </div>

                          <h3>
                            Shop Sustainable
                          </h3>

                          <p>
                            10 points per purchase
                          </p>

                          <button>
                            Earn
                          </button>

                        </div>

                        <div className="earn-card">

                          <div className="earn-icon">
                            🍃
                          </div>

                          <h3>
                            Eco Actions
                          </h3>

                          <p>
                            Complete eco challenges
                          </p>

                          <button>
                            Earn
                          </button>

                        </div>

                        <div className="earn-card">

                          <div className="earn-icon">
                            ✍️
                          </div>

                          <h3>
                            Write Review
                          </h3>

                          <p>
                            Share your experience
                          </p>

                          <button>
                            50 Points
                          </button>

                        </div>

                        <div className="earn-card">

                          <div className="earn-icon">
                            👥
                          </div>

                          <h3>
                            Refer Friend
                          </h3>

                          <p>
                            Invite your friends
                          </p>

                          <button>
                            200 Points
                          </button>

                        </div>

                      </div>

                    </div>

                    {/* REDEEM */}

                    <div className="redeem-section">

                      <div className="redeem-top">

                        <h2>
                          Redeem Your Points
                        </h2>

                        <button>
                          View All →
                        </button>

                      </div>

                      <div className="redeem-grid">

                        <div className="redeem-card">

                          <div className="redeem-img">
                            🏷
                          </div>

                          <h3>$5 Coupon</h3>

                          <p>500 points</p>

                          <button>
                            Redeem
                          </button>

                        </div>

                        <div className="redeem-card">

                          <div className="redeem-img">
                            🍃
                          </div>

                          <h3>$10 Coupon</h3>

                          <p>1000 points</p>

                          <button>
                            Redeem
                          </button>

                        </div>

                        <div className="redeem-card">

                          <div className="redeem-img">
                            👜
                          </div>

                          <h3>Eco Tote Bag</h3>

                          <p>1500 points</p>

                          <button>
                            Redeem
                          </button>

                        </div>

                        <div className="redeem-card">

                          <div className="redeem-img">
                            🌱
                          </div>

                          <h3>Plant A Tree</h3>

                          <p>2000 points</p>

                          <button>
                            Redeem
                          </button>

                        </div>

                      </div>

                    </div>

                  </div>

                  {/* RIGHT */}

                  <div className="rewards-right">

                    <div className="impact-card">

                      <h2>
                        🌿 Your Impact
                      </h2>

                      <div className="impact-line">
                        <span>CO₂ Saved</span>
                        <span>12.5 kg</span>
                      </div>

                      <div className="impact-line">
                        <span>Plastic Avoided</span>
                        <span>8 pieces</span>
                      </div>

                      <div className="impact-line">
                        <span>Trees Supported</span>
                        <span>2</span>
                      </div>

                    </div>

                    {/* ACTIVITY */}

                    <div className="activity-card">

                      <h2>
                        Rewards Activity
                      </h2>

                      <div className="activity-item">

                        <h3>+150</h3>

                        <p>
                          Completed Sustainable
                          Shopper challenge
                        </p>

                      </div>

                      <div className="activity-item">

                        <h3>+200</h3>

                        <p>
                          Referred a friend
                        </p>

                      </div>

                      <div className="activity-item">

                        <h3>-500</h3>

                        <p>
                          Redeemed $5 Coupon
                        </p>

                      </div>

                    </div>

                  </div>

                </div>

              </div>

            )}

          </>

        )}
        {/* ================= AI ASSISTANT ================= */}

{activePage === "assistant" && (

  <div className="assistant-page">

    <div className="assistant-top">

      {/* LEFT SIDE */}

      <div className="assistant-left">

        {/* HERO SECTION */}

        <div className="assistant-hero">

          <div className="assistant-content">

            <h1>Hi there! 👋</h1>

            <h2>I’m Eco Pulse AI</h2>

            <p>
              Ask me anything about eco-friendly products,
              sustainable living tips, or help with shopping.
            </p>

            <div className="assistant-tags">

              <span>🧠 Smart</span>
              <span>🌱 Eco-Friendly</span>
              <span>💚 Helpful</span>
              <span>🎧 Always Here</span>

            </div>

          </div>

          <div className="robot-side">

            <img
              src="https://cdn-icons-png.flaticon.com/512/4712/4712109.png"
              alt="robot"
            />

          </div>

        </div>

        {/* TRY ASKING */}

        <div className="try-box">

          <h2>Try asking me about</h2>

          <div className="try-grid">

            <div className="try-card">
              <div className="try-icon">🛍</div>
              <p>Best eco-friendly products</p>
            </div>

            <div className="try-card">
              <div className="try-icon">💡</div>
              <p>Reduce plastic at home</p>
            </div>

            <div className="try-card">
              <div className="try-icon">🌍</div>
              <p>Sustainable lifestyle tips</p>
            </div>

            <div className="try-card">
              <div className="try-icon">🌱</div>
              <p>Biodegradable products</p>
            </div>

          </div>

        </div>

        {/* CHAT SECTION */}

        <div className="assistant-chat">

          <div className="assistant-bot-msg">
            🤖 I’m here to help you make greener choices 🌍
          </div>

          <div className="chat-messages">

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

          {/* QUICK BUTTONS */}

          <div className="assistant-buttons">

            <button>🛍 Product Recommendations</button>

            <button>🌿 Sustainable Tips</button>

            <button>⚖ Compare Products</button>

            <button>🎧 Order Help</button>

          </div>

          {/* INPUT */}

          <div className="assistant-input">

            <input
              type="text"
              placeholder="Ask me anything..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />

            <button onClick={handleSend}>
              ➤
            </button>

          </div>

        </div>

      </div>

      {/* RIGHT SIDE */}

      <div className="assistant-right">

        {/* HELP CARD */}

        <div className="help-card">

          <h2>✨ What I can help with</h2>

          <ul>

            <li>🛍 Product recommendations</li>
            <li>🌱 Sustainable living tips</li>
            <li>♻ Eco-friendly alternatives</li>
            <li>📦 Explain product benefits</li>
            <li>🎧 Track orders & support</li>

          </ul>

        </div>

        {/* DAILY TIP */}

        <div className="tip-card">

          <h2>💡 Daily Eco Tip 🌿</h2>

          <p>
            Switch to reusable bottles to save plastic waste!
          </p>

          <div className="tip-progress">

            <div className="tip-fill"></div>

          </div>

        </div>

        {/* QUESTIONS */}

        <div className="questions-card">

          <h2>❓ Popular Questions</h2>

          <p>What is biodegradable?</p>
          <p>How to reduce waste?</p>
          <p>Are your products cruelty-free?</p>
          <p>How does carbon neutral shipping work?</p>

        </div>

        {/* SUPPORT */}

        <div className="support-card">

          <h2>🎧 Need human help?</h2>

          <p>
            Connect with our support team.
          </p>

          <button>
            Chat with Support
          </button>

        </div>

      </div>

    </div>

  </div>

)}

      </div>
    
    </div>
    

  );
}
    

export default App;