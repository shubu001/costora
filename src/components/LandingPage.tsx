import './LandingPage.css'

function LandingPage() {
  return (
    <div className="landing-page">
      <header className="landing-navbar">
       <a href="/" className="landing-brand">
  <img
    src="/costora-logo.webp"
    alt="Costora"
    className="landing-brand-logo"
  />
</a>
        <nav>
          <a href="#features">Features</a>
          <a href="#how-it-works">How it works</a>
          <a href="#about">About</a>
        </nav>

        <a href="/app" className="landing-nav-cta">
          Open Dashboard ↗
        </a>
      </header>

      <main>
        <section className="landing-hero">
          <div className="landing-eyebrow">
            <span className="live-dot" />
            INTELLIGENT LLM COST OPTIMIZATION
          </div>

          <h1>
            Your AI deserves
            <br />
            <span>smarter economics.</span>
          </h1>

          <p>
            Stop overpaying for AI. Analyze your LLM workload,
            compare model costs and discover smarter ways to
            reduce your AI spending.
          </p>

          <div className="landing-actions">
            <a href="/app" className="landing-primary">
              Start Optimizing <span>↗</span>
            </a>

            <a href="#features" className="landing-secondary">
              Explore Platform ↓
            </a>
          </div>

          <div className="landing-trust">
            <span>✦ No credit card required</span>
            <span>✦ Free to get started</span>
            <span>✦ Data-driven insights</span>
          </div>

          <div className="hero-visual">
            <div className="visual-topbar">
              <div className="visual-dots">
                <i />
                <i />
                <i />
              </div>
              <span>COSTORA / INTELLIGENCE</span>
              <span className="visual-status">● LIVE PREVIEW</span>
            </div>

            <div className="visual-content">
              <div className="visual-heading">
                <div>
                  <span>YOUR AI SPENDING</span>
                  <h3>Cost intelligence.</h3>
                </div>
                <span className="visual-period">MONTHLY OVERVIEW</span>
              </div>

              <div className="visual-metrics">
                <div className="visual-metric">
                  <span>Current spend</span>
                  <strong>$2,840</strong>
                  <small>Baseline estimate</small>
                </div>

                <div className="visual-metric highlighted">
                  <span>Optimized spend</span>
                  <strong>$1,760</strong>
                  <small>Illustrative scenario</small>
                </div>

                <div className="visual-metric">
                  <span>Potential savings</span>
                  <strong className="saving-value">$1,080</strong>
                  <small>Estimated monthly</small>
                </div>
              </div>

              <div className="visual-chart">
                <div className="chart-title">
                  <span>SPENDING OPPORTUNITY</span>
                  <span>ILLUSTRATIVE DATA</span>
                </div>

                <div className="chart-bars">
                  {[45, 65, 53, 83, 59, 95, 70, 78, 55, 88, 66, 100].map(
                    (height, index) => (
                      <div className="chart-column" key={index}>
                        <div
                          className="chart-bar"
                          style={{ height: `${height}%` }}
                        />
                      </div>
                    )
                  )}
                </div>
              </div>

              <div className="visual-bottom">
                <span>✦ Smarter models. Better economics.</span>
                <span>POWERED BY COSTORA</span>
              </div>
            </div>
          </div>
        </section>

        <section className="provider-strip">
          <p>BUILT FOR THE AI ECOSYSTEM</p>
          <div>
            <span>OpenAI</span>
            <span>ANTHROPIC</span>
            <span>Google Gemini</span>
            <span>MISTRAL</span>
            <span>DeepSeek</span>
          </div>
        </section>

        <section className="landing-features" id="features">
          <div className="landing-section-heading">
            <span>THE COSTORA ADVANTAGE</span>
            <h2>
              Make every AI token
              <br />
              work harder.
            </h2>
            <p>
              Everything you need to understand, compare and
              optimize your LLM infrastructure costs.
            </p>
          </div>

          <div className="landing-feature-grid">
            <article className="landing-feature-card">
              <div className="landing-feature-icon">⌁</div>
              <span>01 / ANALYZE</span>
              <h3>Understand your spending</h3>
              <p>
                Calculate your current AI expenses using real workload
                inputs and configured model pricing.
              </p>
            </article>

            <article className="landing-feature-card">
              <div className="landing-feature-icon">↗</div>
              <span>02 / OPTIMIZE</span>
              <h3>Find smarter savings</h3>
              <p>
                Explore caching, batching, model routing and
                committed-capacity scenarios.
              </p>
            </article>

            <article className="landing-feature-card">
              <div className="landing-feature-icon">◈</div>
              <span>03 / COMPARE</span>
              <h3>Choose the right model</h3>
              <p>
                Compare model alternatives and understand their
                estimated impact on your budget.
              </p>
            </article>
          </div>
        </section>

        <section className="landing-how" id="how-it-works">
          <div className="landing-section-heading">
            <span>HOW IT WORKS</span>
            <h2>Three steps to smarter AI spending.</h2>
          </div>

          <div className="landing-steps">
            <div>
              <span>01</span>
              <h3>Describe your workload</h3>
              <p>
                Enter your model, monthly requests and token usage.
                You can also describe your workload in plain English.
              </p>
            </div>

            <div>
              <span>02</span>
              <h3>Analyze the numbers</h3>
              <p>
                Explore your baseline spending, model alternatives
                and optimization opportunities.
              </p>
            </div>

            <div>
              <span>03</span>
              <h3>Make informed decisions</h3>
              <p>
                Review potential savings and share your
                cost optimization report.
              </p>
            </div>
          </div>
        </section>

        <section className="landing-cta" id="about">
          <span>YOUR NEXT SMARTER DECISION STARTS HERE</span>
          <h2>
            Spend less on AI.
            <br />
            Build more with it.
          </h2>
          <p>
            Take the guesswork out of LLM economics.
            Start analyzing your AI workload today.
          </p>
          <a href="/app" className="landing-primary">
            Explore Costora Dashboard ↗
          </a>
        </section>
      </main>

      <footer className="landing-footer">
  <a href="/" className="landing-logo">
    <img
      src="/costora-logo.webp"
      alt="Costora"
      className="landing-footer-logo"
    />
  </a>

  <p>Smarter AI. Lower Costs. Better Decisions.</p>
  <span>©️ 2026 Costora. All rights reserved.</span>
</footer>
    </div>
  )
}

export default LandingPage