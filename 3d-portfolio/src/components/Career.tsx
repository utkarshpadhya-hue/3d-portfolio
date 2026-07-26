import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My projects <span>&</span>
          <br /> hackathons
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AI/ML Lead</h4>
                <h5>SentinelID AI</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Building a continuous identity-trust platform for banking security —
              combining behavioral risk scoring with an LLM-powered explainability
              layer — for the Bank of Baroda × IITGN Hackathon 2026.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Hackathon Winner</h4>
                <h5>Impacthon Hackathon 2026</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Built a real-time AI-based sign language translator using OpenCV and
              computer vision, converting hand gestures to text/speech — won 1st
              place among competing teams.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>ML Researcher</h4>
                <h5>ISRO-Affiliated Hackathon</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Building a time-series ML model to forecast the particle radiation
              environment around ISRO's geostationary satellites, using Python and
              Pandas on satellite telemetry data.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full-Stack Developer</h4>
                <h5>Mentor Desk & VendorBridge</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Shipped a full-stack mentorship platform (React.js, .NET, MongoDB)
              and a procurement/vendor management ERP module on Odoo covering the
              full purchase lifecycle.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
