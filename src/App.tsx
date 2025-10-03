import React, { useState } from 'react';
import './App.css';
import WhyBAGR from './components/WhyBAGR';
import WhyNow from './components/WhyNow';
import WhyUs from './components/WhyUs';
import WhatsInItForMe from './components/WhatsInItForMe';
import MobileWhyBAGR from './components/MobileWhyBAGR';
import MobileWhyNow from './components/MobileWhyNow';
import MobileWhyUs from './components/MobileWhyUs';
import MobileWhatsInItForMe from './components/MobileWhatsInItForMe';
import useMobile from './hooks/useMobile';

function App() {
  const [email, setEmail] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const isMobile = useMobile();

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    setErrorMessage(''); // Clear error when user types
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!email) {
      setErrorMessage('Please enter a valid email address.');
      return;
    } else if (!emailRegex.test(email)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setErrorMessage('');
    
    try {
      const response = await fetch('https://bagr-email-service-production.up.railway.app/api/v1/email/newsletter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          to: email,
          subject: 'Welcome to BAGЯ - Your Beat Auction Journey Starts Here!',
          content: 'Welcome to the BAGЯ community! You\'re now part of the exclusive group of producers who will revolutionize how beats are sold. Stay tuned for beta access and exclusive updates!'
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert('Welcome to the BAGЯ community! Check your email for our exclusive message.');
        setEmail(''); // Clear the email field
      } else {
        setErrorMessage(data.message || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting email:', error);
      setErrorMessage('Network error. Please check your connection and try again.');
    }
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };
  return (
    <div className="App">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="nav-container">
          <ul className="nav-list">
            <li className="nav-item">
              <a href="#" className="nav-link active" onClick={(e) => { e.preventDefault(); scrollToSection('hero'); }}>Home</a>
            </li>
            <li className="nav-item">
              <a href="#" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('why-bagr'); }}>Why BAGЯ</a>
            </li>
            <li className="nav-item">
              <a href="#" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('why-now'); }}>Why Now</a>
            </li>
            <li className="nav-item">
              <a href="#" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('why-us'); }}>Why Us</a>
            </li>
            <li className="nav-item">
              <a href="#" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('whats-in-it'); }}>What's In It For Me</a>
            </li>
          </ul>
        </div>
      </nav>

      {/* Main Content */}
      <div className="main-content">
        {/* Hero Section */}
        <section id="hero" className="hero-section">
          <h1 className="main-headline">B<span className="letter-a">A</span><span className="letter-g">G</span><span className="spinning-r">Я</span></h1>
          <div className="sub-headline-container">
            <p className="sub-headline-1">
              <span><strong className="bold-text">bid </strong>live &nbsp;&nbsp;x<strong className="bold-text"> &nbsp;&nbsp;shop </strong>live &nbsp;&nbsp;x &nbsp;&nbsp;<strong className="bold-text">bank </strong>live&nbsp;</span>
            </p>
            <p className="sub-headline-break"><span><br /></span></p>
            <p className="sub-headline-2">
              <span>where hip hop producers go live, drop a beat, n get the bag💰</span>
            </p>
          </div>
        </section>

        {/* Purple Section */}
        <section className="purple-section">
          <h3 className="purple-headline">👉 got bangers fr fr? let the culture decide</h3>
          <p className="purple-description">drop ur email for secrets, ultrarare beta access, n a chance to win 33% off/mo._first 1,200 producers only</p>
          <form onSubmit={handleSubmit} className="email-section">
            <input 
              type="email" 
              placeholder="Email" 
              className="email-input" 
              value={email}
              onChange={handleEmailChange}
            />
            <button type="submit" className="cta-button">I WANT IN</button>
          </form>
          {errorMessage && (
            <p className="error-message">{errorMessage}</p>
          )}
        </section>

        {/* Why BAGЯ Section */}
        <div id="why-bagr">
          {isMobile ? <MobileWhyBAGR /> : <WhyBAGR />}
        </div>

        {/* Yellow Section */}
        <section className="yellow-section">
          <div className="yellow-container">
            <div className="yellow-top-section">
              <h3 className="yellow-headline">👉vst wishlist lookin like a whole meal?</h3>
              <form className="yellow-email-section" onSubmit={handleSubmit}>
                <input 
                  type="email" 
                  placeholder="Email" 
                  className="yellow-email-input" 
                  value={email}
                  onChange={handleEmailChange}
                />
                <button type="submit" className="yellow-cta-button">UNLOCK</button>
              </form>
            </div>
            <p className="yellow-description">
              drop ur email to start eatin good, unlock beta access, n manifest 33% off/mo. _first 1,200 producers only
            </p>
          </div>
        </section>

        {/* Why Now Section */}
        <div id="why-now">
          {isMobile ? <MobileWhyNow /> : <WhyNow />}
        </div>

        {/* Second Yellow Section */}
        <section className="yellow-section-2">
          <div className="yellow-container-2">
            <div className="yellow-top-section-2">
              <h3 className="yellow-headline-2">👉bro still beggin for free beats?</h3>
              <form className="yellow-email-section-2" onSubmit={handleSubmit}>
                <input 
                  type="email" 
                  placeholder="Email" 
                  className="yellow-email-input-2" 
                  value={email}
                  onChange={handleEmailChange}
                />
                <button type="submit" className="yellow-cta-button-2">NO BRO</button>
              </form>
            </div>
            <p className="yellow-description-2">
              drop ur email so bro finally start payin, snag beta access, n snatch 33% off/mo. _first 1,200 producers only
            </p>
          </div>
        </section>

        {/* Why Us Section */}
        <div id="why-us">
          {isMobile ? <MobileWhyUs /> : <WhyUs />}
        </div>

        {/* Third Yellow Section */}
        <section className="yellow-section-3">
          <div className="yellow-container-3">
            <div className="yellow-top-section-3">
              <h3 className="yellow-headline-3">bae bored of nuggs n dollar menu?</h3>
              <form className="yellow-email-section-3" onSubmit={handleSubmit}>
                <input 
                  type="email" 
                  placeholder="Email" 
                  className="yellow-email-input-3" 
                  value={email}
                  onChange={handleEmailChange}
                />
                <button type="submit" className="yellow-cta-button-3">G.O.A.T.</button>
              </form>
            </div>
            <p className="yellow-description-3">
              drop ur email to prove u not a chad, get beta access, n deebo  <br />  33% off/mo. _first 1,200 producers only
            </p>
          </div>
        </section>

        {/* What's In It For Me Section */}
        <div id="whats-in-it">
          {isMobile ? <MobileWhatsInItForMe /> : <WhatsInItForMe />}
        </div>

        {/* Final White Section */}
        <section className="white-section">
          <div className="white-container">
            <div className="white-top-section">
              <h3 className="white-headline">momma said no more Ls... so take this W</h3>
              <form className="white-email-section" onSubmit={handleSubmit}>
                <input 
                  type="email" 
                  placeholder="Email" 
                  className="white-email-input" 
                  value={email}
                  onChange={handleEmailChange}
                />
                <button type="submit" className="white-cta-button">DUBS</button>
              </form>
            </div>
            <p className="white-description">
              drop ur email to show her the receipts, bag beta access, n claim 33% off/mo. _first 1,200 producers only
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

export default App;
