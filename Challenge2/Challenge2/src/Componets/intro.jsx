import "../styles/intro.css";

function Intro() {
  return (
    <section className="intro-section">
      <div className="intro-content">
        <h1 className="intro-title">We create super-awesome designs</h1>
        <p className="intro-description">
          Duis aute irure in reprehenderit in voluptate velit esse cillum dolore
          eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.
        </p>

        <div className="grid-container">
          <div className="grid-item">
            <div className="grid-text">
              <h3>Amazing Design</h3>
              <p>Sample text. Click to select the text box. Click again or double click to start editing the text.</p>
            </div>
            <img src="/check.png" alt="check" />
          </div>

          <div className="grid-item">
            <div className="grid-text">
              <h3>Copywriting</h3>
              <p> Sample text. Click to select the text box. Click again or double click to start editing the text.</p>
            </div>
            <img src="/check.png" alt="check" />
          </div>

          <div className="grid-item">
            <div className="grid-text">
              <h3>Development</h3>
              <p>Sample text. Click to select the text box. Click again or double click to start editing the text.</p>
            </div>
            <img src="/check.png" alt="check" />
          </div>

          <div className="grid-item">
            <div className="grid-text">
              <h3>24/7 Support</h3>
              <p>Sample text. Click to select the text box. Click again or double click to start editing the text</p>
            </div>
            <img src="/check.png" alt="check" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Intro;
