import { Link } from "react-router-dom";

import "../styles/LandingPage.css";

function LandingPage() {

  return (

    <div className="landing-page">

      {/* HEADER */}

      <header className="header">

        <div className="logo">

          <img
            src="https://i.ibb.co/W4kVdQS2/Logo-fotor-2025042221411.jpg"
            alt="logo"
          />

          <h2>Track My Budget</h2>

        </div>

        <nav>

          <a href="#features">
            Features
          </a>

          <a href="#steps">
            How It Works
          </a>

          <Link to="/dashboard">
            Dashboard
          </Link>

        </nav>

        <div className="header-buttons">

          <Link to="/login">
            <button>
              Login
            </button>
          </Link>

        </div>

      </header>

      {/* HERO SECTION */}

      <section className="hero">

        <div className="hero-content">

          <h1>
            Track, Save and Grow
            <br />
            Your Financial Future
          </h1>

          <p>
            Upload statements,
            analyze spending,
            manage budgets and gain
            financial insights —
            all in one place.
          </p>

          <Link to="/upload">

            <button className="hero-btn">

              Get Started

            </button>

          </Link>

        </div>

      </section>

      {/* FEATURES */}

      <section
        className="features-section"
        id="features"
      >

        <h2>
          Highlighted Traits of
          Track My Budget
        </h2>

        <div className="features-grid">

          <div className="feature-card">

            <h1>🏦</h1>

            <h3>
              Online Transactions
            </h3>

            <p>
              Automatically fetch and
              analyze transactions
              from statement PDFs.
            </p>

          </div>

          <div className="feature-card">

            <h1>🧾</h1>

            <h3>
              Manual Tracking
            </h3>

            <p>
              Add offline cash expenses
              manually with ease.
            </p>

          </div>

          <div className="feature-card">

            <h1>📊</h1>

            <h3>
              Visual Insights
            </h3>

            <p>
              Understand spending
              through interactive
              graphs and analytics.
            </p>

          </div>

          <div className="feature-card">

            <h1>🔔</h1>

            <h3>
              Budget Alerts
            </h3>

            <p>
              Get notified when
              expenses exceed
              your limits.
            </p>

          </div>

          <div className="feature-card">

            <h1>⏰</h1>

            <h3>
              Smart Reminders
            </h3>

            <p>
              Daily reminders help
              maintain consistent
              tracking habits.
            </p>

          </div>

          <div className="feature-card">

            <h1>📚</h1>

            <h3>
              Financial Learning
            </h3>

            <p>
              Explore blogs and
              resources to improve
              money management.
            </p>

          </div>

        </div>

      </section>

      {/* STEPS */}

      <section
        className="steps-section"
        id="steps"
      >

        <h2>
          How to Give Your Money
          a Makeover?
        </h2>

        <div className="step-card">

          <img
            src="https://i.ibb.co/rRGT1Hf7/thumbnail-phone.webp"
            alt="step1"
          />

          <div>

            <h3>Step 1</h3>

            <p>
              Upload bank statements
              and automatically fetch
              online transactions.
            </p>

          </div>

        </div>

        <div className="step-card reverse">

          <img
            src="https://i.ibb.co/Q36ybJQx/thumbnail-rupaay.webp"
            alt="step2"
          />

          <div>

            <h3>Step 2</h3>

            <p>
              Analyze finances with
              beautiful charts and
              simple analytics.
            </p>

          </div>

        </div>

        <div className="step-card">

          <img
            src="https://i.ibb.co/v6n6b1k0/moneybag.png"
            alt="step3"
          />

          <div>

            <h3>Step 3</h3>

            <p>
              Set budgets and control
              spending smarter.
            </p>

          </div>

        </div>

      </section>

      {/* FOOTER */}

      <footer className="footer">

        <h3>
          Track My Budget
        </h3>

        <p>
          Smart finance tracking
          built for better money
          management.
        </p>

      </footer>

    </div>
  );
}

export default LandingPage;