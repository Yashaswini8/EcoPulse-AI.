import React, { useState } from 'react';
import { decisionCategories } from './decisionData';

export default function MainDashboard() {
  const [activeTab, setActiveTab] = useState('Travel');
  const [ecoScore, setEcoScore] = useState(82);
  const [ecoCoins, setEcoCoins] = useState(250);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { sender: 'ai', text: "Hello! I am EcoPulse AI. Ask me about your real-time travel or dining impact options." }
  ]);

  const handleSelectOption = (coins, isRecommended) => {
    setEcoCoins(prev => prev + coins);
    if (isRecommended) {
      setEcoScore(prev => Math.min(prev + 2, 100));
      alert(`Awesome selection! You unlocked +${coins} Eco Coins and elevated your Eco Score!`);
    } else {
      setEcoScore(prev => Math.max(prev - 3, 0));
      alert(`Option logged. You received +${coins} basic coins, but choosing less sustainable alternatives impacts your score line.`);
    }
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput;
    setChatInput('');
    setChatMessages(prev => [...prev, { sender: 'user', text: userMsg }]);

    setTimeout(() => {
      let aiReply = "Analyzing structural trade-offs... To maximize environmental points, prioritize choosing local restaurant nodes or rail travel pathways today.";
      if (userMsg.toLowerCase().includes('travel') || userMsg.toLowerCase().includes('metro')) {
        aiReply = "Traffic patterns indicate congestion ahead. Taking the Metro right now reduces your footprint by 2.7kg of CO₂ compared to a private car!";
      } else if (userMsg.toLowerCase().includes('food') || userMsg.toLowerCase().includes('eat')) {
        aiReply = "Selecting a plant-based meal right now saves roughly 1,500 liters of virtual agricultural water usage!";
      }
      setChatMessages(prev => [...prev, { sender: 'ai', text: aiReply }]);
    }, 800);
  };

  return (
    <div style={{ display: 'flex', height: '100vh', background: '#050b14' }}>
      
      {/* SIDEBAR BLOCK */}
      <div style={{ width: '280px', background: '#0a101d', borderRight: '1px solid #1e293b', padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div className="globe-wrapper" style={{ width: '40px', height: '40px' }}>
            <div className="globe-atmosphere" />
            <div className="globe-surface" />
          </div>
          <h2 style={{ color: '#00e676', margin: 0, fontSize: '22px', fontWeight: '700' }}>EcoPulse AI</h2>
        </div>

        {/* METRICS TRACKER */}
        <div style={{ background: '#111928', borderRadius: '12px', padding: '16px', textAlign: 'center', border: '1px solid #1f2a3d' }}>
          <p style={{ margin: '0 0 8px 0', fontSize: '13px', color: '#94a3b8', fontWeight: '600' }}>YOUR ECO SCORE</p>
          <div style={{ position: 'relative', width: '100px', height: '100px', margin: '0 auto 12px auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg style={{ position: 'absolute', width: '100px', height: '100px', transform: 'rotate(-90deg)' }}>
              <circle cx="50" cy="50" r="42" stroke="#1e293b" strokeWidth="6" fill="transparent" />
              <circle cx="50" cy="50" r="42" stroke="#00e676" strokeWidth="6" fill="transparent" strokeDasharray={263} strokeDashoffset={263 - (263 * ecoScore) / 100} style={{ transition: 'stroke-dashoffset 0.8s ease' }} />
            </svg>
            <span style={{ fontSize: '24px', fontWeight: '700', color: '#fff' }}>{ecoScore}</span>
          </div>
          <div style={{ fontSize: '14px', color: '#f59e0b', fontWeight: '600' }}>
            🪙 {ecoCoins} <span style={{ color: '#94a3b8', fontSize: '12px' }}>Eco Coins</span>
          </div>
        </div>

        {/* NAVIGATION MENUS */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {['Dashboard', 'Travel', 'Food', 'Shopping', 'Rewards', 'AI Assistant'].map((tab) => {
            const isSupported = tab === 'Travel' || tab === 'Food' || tab === 'AI Assistant';
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => isSupported && setActiveTab(tab)}
                style={{
                  width: '100%', padding: '12px 16px', textAlign: 'left', borderRadius: '8px',
                  border: 'none', cursor: isSupported ? 'pointer' : 'not-allowed',
                  background: isActive ? 'rgba(0, 230, 118, 0.15)' : 'transparent',
                  color: isActive ? '#00e676' : isSupported ? '#94a3b8' : '#475569',
                  fontWeight: isActive ? '600' : '400', transition: 'all 0.2s'
                }}
              >
                {tab === 'Travel' && '🚆 '}
                {tab === 'Food' && '🍔 '}
                {tab === 'AI Assistant' && '🤖 '}
                {!['Travel', 'Food', 'AI Assistant'].includes(tab) && '📁 '}
                {tab} {!isSupported && <span style={{fontSize:'9px', color:'#ef4444'}}>(Locked)</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* CORE DISPLAY WINDOW */}
      <div style={{ flex: 1, padding: '40px', overflowY: 'auto' }}>
        {activeTab === 'Dashboard' || activeTab === 'Travel' || activeTab === 'Food' ? (
          <div>
            <h1 style={{ fontSize: '28px', marginBottom: '8px' }}>{decisionCategories[activeTab]?.title || "Active Engine Layout"}</h1>
            <p style={{ color: '#94a3b8', marginBottom: '32px' }}>Real-time systemic recommendations generated contextually at the current decision boundary window.</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {decisionCategories[activeTab]?.options.map((opt) => (
                <div 
                  key={opt.id}
                  style={{
                    background: '#0a101d', border: opt.isRecommended ? '1px solid #00e676' : '1px solid #1e293b',
                    borderRadius: '12px', padding: '24px', display: 'flex', justifyContent: 'space-between',
                    alignItems: 'center', boxShadow: '0 4px 20px rgba(0,0,0,0.2)', position: 'relative'
                  }}
                >
                  <div style={{ flex: 1, paddingRight: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                      <h3 style={{ margin: 0, fontSize: '18px', color: '#fff' }}>{opt.title}</h3>
                      <span style={{ fontSize: '11px', background: opt.isRecommended ? '#00e676' : '#1e293b', color: opt.isRecommended ? '#050b14' : '#94a3b8', padding: '2px 8px', borderRadius: '20px', fontWeight: '700' }}>
                        {opt.metricBadge}
                      </span>
                    </div>
                    <p style={{ margin: '0 0 12px 0', fontSize: '14px', color: '#94a3b8' }}>{opt.description}</p>
                    <div style={{ color: opt.isRecommended ? '#00e676' : '#38bdf8', fontSize: '13px', fontWeight: '600' }}>{opt.ecoImpact}</div>
                  </div>
                  <button
                    onClick={() => handleSelectOption(opt.coinsReward, opt.isRecommended)}
                    style={{
                      background: opt.isRecommended ? 'linear-gradient(90deg, #00e676, #06b6d4)' : '#1e293b',
                      color: opt.isRecommended ? '#050b14' : '#fff', border: 'none', padding: '12px 24px',
                      borderRadius: '8px', cursor: 'pointer', fontWeight: '700', whiteSpace: 'nowrap', transition: 'transform 0.1s'
                    }}
                  >
                    Choose Option (+{opt.coinsReward} 🪙)
                  </button>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* AI ASSISTANT VIEW WINDOW */
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <h1 style={{ fontSize: '26px', marginBottom: '4px' }}>🤖 Eco AI Conversational Assistant</h1>
            <p style={{ color: '#94a3b8', marginBottom: '24px' }}>Inquire regarding contextual emission reductions or direct choice comparative analysis vectors.</p>
            
            <div style={{ flex: 1, background: '#0a101d', border: '1px solid #1e293b', borderRadius: '12px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
              <div style={{ flex: 1, padding: '20px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {chatMessages.map((msg, idx) => (
                  <div key={idx} style={{ alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start', maxWidth: '70%', background: msg.sender === 'user' ? '#00e676' : '#1e293b', color: msg.sender === 'user' ? '#050b14' : '#f8fafc', padding: '12px 16px', borderRadius: '12px', fontSize: '14px', fontWeight: '500' }}>
                    {msg.text}
                  </div>
                ))}
              </div>
              <form onSubmit={handleSendMessage} style={{ display: 'flex', borderTop: '1px solid #1e293b', padding: '12px', background: '#0d1527' }}>
                <input
                  type="text"
                  placeholder="Ask EcoPulse AI (e.g., 'Should I take the metro today?')..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  style={{ flex: 1, background: '#050b14', border: '1px solid #1e293b', borderRadius: '6px', padding: '12px', color: '#fff', fontSize: '14px', outline: 'none' }}
                />
                <button type="submit" style={{ marginLeft: '12px', background: '#00e676', color: '#050b14', border: 'none', padding: '0 24px', borderRadius: '6px', fontWeight: '700', cursor: 'pointer' }}>
                  Send
                </button>
              </form>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}