import React from 'react';
import './MobileWhatsInItForMe.css';

const MobileWhatsInItForMe: React.FC = () => {
  return (
    <section className="mobile-whats-in-it-for-me-section">
      <div className="mobile-container">
        <h2 className="mobile-section-heading">
          <span>What's In It For Me → Producers, Artists, &amp; Fans</span>
          <hr className="mobile-section-divider" />
        </h2>
        <div className="mobile-content-layout">
          <div className="mobile-content-text">
            <h4 className="mobile-content-heading">live shopping = future of brands and retail.</h4>
            <div className="mobile-content-description">
              <p><span>• <strong>producers </strong>blow up quicker, bag money faster + scale without limits</span></p>
              <p><span><br /></span></p>
              <p><span>• <strong>artists </strong>tap in real-time, have no usage caps + full creative ctrl&nbsp;</span></p>
              <p><span><br /></span></p>
              <p><span>• <strong>fans</strong> go feral<strong>,</strong> watch, react + tip</span></p>
            </div>
          </div>
          <div className="mobile-content-image">
            <img src="/Image4.webp" alt="What's In It For Me" className="mobile-app-image" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MobileWhatsInItForMe;









