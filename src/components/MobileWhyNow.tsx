import React from 'react';
import './MobileWhyNow.css';

const MobileWhyNow: React.FC = () => {
  return (
    <section className="mobile-why-now-section">
      <div className="mobile-container">
        <h2 className="mobile-section-heading">
          <span>Why Now → Producers Doin Sh** A** Backwards</span>
          <hr className="mobile-section-divider" />
        </h2>
        <div className="mobile-content-layout">
          <div className="mobile-content-text">
            <h4 className="mobile-content-heading">free beats? adSense? nonsense.</h4>
            <div className="mobile-content-description">
              <p><span>👉 <strong>"free" kills premium psychology</strong>&nbsp;</span></p>
              <p><span>👉 <strong>ad revenue = pennies</strong>, volatile, dying&nbsp;</span></p>
              <p><span>👉 creators <strong>mint millions selling live</strong> on TikTok & Whatnot</span></p>
              <p><span>👉 <strong>direct-to-fan</strong> is music's next default setting</span></p>
            </div>
          </div>
          <div className="mobile-content-image">
            <img src="/Image1.webp" alt="Why Now" className="mobile-app-image" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MobileWhyNow;









