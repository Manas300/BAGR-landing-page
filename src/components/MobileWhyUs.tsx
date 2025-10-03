import React from 'react';
import './MobileWhyUs.css';

const MobileWhyUs: React.FC = () => {
  return (
    <section className="mobile-why-us-section">
      <div className="mobile-container">
        <h2 className="mobile-section-heading">
          <span>Why Us → No One Closer to the Culture</span>
          <hr className="mobile-section-divider" />
        </h2>
        <div className="mobile-content-layout">
          <div className="mobile-content-text">
            <h4 className="mobile-content-heading">producers turned founders. we lived it.</h4>
            <div className="mobile-content-description">
              <p><span>&nbsp;🚀 <strong>&nbsp;no more</strong> chasing placements&nbsp;</span></p>
              <p><span>&nbsp;🚀 <strong>&nbsp;no more </strong>juggling 333 YouTube channels&nbsp;</span></p>
              <p><span>&nbsp;🚀 &nbsp;<strong>no more</strong> money left on the table</span></p>
              <p><span>&nbsp;🚀 &nbsp;<strong>no more</strong> confusing licenses</span></p>
            </div>
          </div>
          <div className="mobile-content-image">
            <img src="/Image3.webp" alt="Why Us" className="mobile-app-image" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MobileWhyUs;









