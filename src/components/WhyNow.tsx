import React from 'react';
import './WhyNow.css';

const WhyNow: React.FC = () => {
  return (
    <section className="why-now-section">
      <div className="container">
        <h2 className="section-heading">
          <span>Why Now → Producers Doin Sh** A** Backwards</span>
          <hr className="section-divider" />
        </h2>
        <div className="why-now-content-grid">
          <div className="why-now-content-text">
            <h4 className="why-now-content-heading">free beats? adSense? nonsense.</h4>
            <div className="why-now-content-description">
              <p><span>👉 <strong>"free" kills premium psychology</strong>&nbsp;</span></p>
              <p><span>👉 <strong>ad revenue = pennies</strong>, volatile, dying&nbsp;</span></p>
              <p><span>👉 creators <strong>mint millions selling live</strong> on TikTok & Whatnot</span></p>
              <p><span>👉 <strong>direct-to-fan</strong> is music's next default setting</span></p>
            </div>
          </div>
          <div className="why-now-content-image">
            <img src="/Image1.webp" alt="Why Now" className="why-now-app-image" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyNow;