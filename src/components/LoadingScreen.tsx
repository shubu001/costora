import './LoadingScreen.css'

function LoadingScreen() {
  return (
    <div className="costora-loader">
      <div className="loader-noise" />

      <div className="loader-content">
        <div className="loader-logo-stage">
          <div className="loader-ring loader-ring-one" />
          <div className="loader-ring loader-ring-two" />

          <div className="loader-logo-glow" />

          <img
            src="/costora-logo.webp"
            alt="Costora"
            className="loader-logo"
          />
        </div>

        

        <p className="loader-tagline">
          Smarter AI. Lower Costs. Better Decisions.
        </p>

        <div className="loader-progress">
          <div className="loader-progress-track">
            <div className="loader-progress-fill" />
          </div>
        </div>

        <p className="loader-status">
          Preparing your workspace
          <span className="loader-dots">...</span>
        </p>
      </div>

      <div className="loader-bottom">
        <span>POWERED BY COSTORA</span>
        <span>EST. 2026</span>
      </div>
    </div>
  )
}

export default LoadingScreen