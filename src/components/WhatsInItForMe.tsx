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
              <div className="category-section">
                <h5 className="category-heading">🎧 <strong>producers:</strong></h5>
                <ul className="category-list">
                  <li>blow up quicker</li>
                  <li>bag money faster</li>
                  <li>scale without limits</li>
                </ul>
              </div>
              
              <div className="category-section">
                <h5 className="category-heading">🎤 <strong>artists:</strong></h5>
                <ul className="category-list">
                  <li>tap in real-time</li>
                  <li>have no usage caps</li>
                  <li>full creative ctrl</li>
                </ul>
              </div>
              
              <div className="category-section">
                <h5 className="category-heading">🙌 <strong>fans:</strong></h5>
                <ul className="category-list">
                  <li>watch</li>
                  <li>react</li>
                  <li>tip</li>
                </ul>
              </div>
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
