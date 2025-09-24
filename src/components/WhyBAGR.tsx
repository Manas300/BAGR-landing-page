import React from 'react';
import './WhyBAGR.css';

const WhyBAGR: React.FC = () => {
  return (
    <section className="why-bagr-section">
      <div className="container">
        <h2 className="section-heading">
          <span>Why BAGR → The Future Beatconomy</span>
          <hr className="section-divider" />
        </h2>
        <div className="content-grid">
          <div className="content-text">
            <h4 className="content-heading">old beat marketplaces? static. saturated.</h4>
            <div className="content-description">
              <p><span>BAGR = diffrnt</span></p>
              <p><span>✅ <strong>mobile-native.</strong> your beat business now fits in your pocket</span></p>
              <p><span>✅ <strong>live bidding wars.</strong> artists fight, prices climb, hype you up&nbsp;</span></p>
              <p><span>✅ <strong>fun AF.</strong> like roblox with a cash app ending</span></p>
              <p><span>✅ <strong>live fans.</strong> emojis flood, tips drop, your stream blows up&nbsp;</span></p>
              <p><span><br /></span></p>
              <p><span><br /></span></p>
            </div>
          </div>
          <div className="content-image">
            <img src="/Image1.webp" alt="BAGR Mobile App" className="app-image" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyBAGR;
