import React from 'react';
import './WhatsInItForMe.css';

const WhatsInItForMe: React.FC = () => {
  return (
    <section className="whats-in-it-for-me-section">
      <div className="container">
        <h2 className="section-heading">
          <span>What's In It For Me → Producers, Artists, & Fans</span>
          <hr className="section-divider" />
        </h2>
        <div className="whats-in-it-for-me-content-grid">
          <div className="whats-in-it-for-me-content-text">
            <h4 className="whats-in-it-for-me-content-heading">live shopping = future of brands and retail.</h4>
            <div className="whats-in-it-for-me-content-description">
              <p><span>• <strong>producers </strong>blow up quicker, bag money faster + scale without limits</span></p>
              <p><span><br /></span></p>
              <p><span>• <strong>artists </strong>tap in real-time, have no usage caps + full creative ctrl&nbsp;</span></p>
              <p><span><br /></span></p>
              <p><span>• <strong>fans</strong> go feral<strong>,</strong> watch, react + tip</span></p>
            </div>
          </div>
          <div className="whats-in-it-for-me-content-image">
            <img src="/Image4.webp" alt="What's In It For Me" className="whats-in-it-for-me-app-image" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatsInItForMe;
