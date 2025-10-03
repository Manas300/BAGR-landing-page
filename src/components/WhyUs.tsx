import React from 'react';
import './WhyUs.css';

const WhyUs: React.FC = () => {
  return (
    <section className="why-us-section">
      <div className="container">
        <h2 className="section-heading">
          <span>Why Us → No One Closer to the Culture</span>
          <hr className="section-divider" />
        </h2>
        <div className="why-us-content-grid">
          <div className="why-us-content-text">
            <h4 className="why-us-content-heading">producers turned founders. we lived it.</h4>
            <div className="why-us-content-description">
              <p><span>&nbsp;🚀 <strong>&nbsp;no more</strong> chasing placements&nbsp;</span></p>
              <p><span>&nbsp;🚀 <strong>&nbsp;no more </strong>juggling 333 YouTube channels&nbsp;</span></p>
              <p><span>&nbsp;🚀 &nbsp;<strong>no more</strong> money left on the table</span></p>
              <p><span>&nbsp;🚀 &nbsp;<strong>no more</strong> confusing licenses</span></p>
            </div>
          </div>
          <div className="why-us-content-image">
            <img src="/Image3.webp" alt="Why Us" className="why-us-app-image" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;









