import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Developer cum Trainer</h4>
                <h5>Solitaire Infosys Pvt Ltd</h5>
              </div>
              <h3>2022 - NOW</h3>
            </div>
            <p>
              Developing web applications using MERN/PHP-MySQL stack. Managing
              end-to-end project lifecycle and mentoring junior developers while
              ensuring code quality and performance.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Technical Trainer & Mentor</h4>
                <h5>Solitaire Infosys Pvt Ltd</h5>
              </div>
              <h3>2022 - NOW</h3>
            </div>
            <p>
              Training students on full stack technologies and project
              development. Conducted technical workshops on web development and
              volunteered as a mentor for internship training programs.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Project Lead</h4>
                <h5>Solitaire Infosys Pvt Ltd</h5>
              </div>
              <h3>2022 - NOW</h3>
            </div>
            <p>
              Guided students from various universities through project development 
              and assignments. Mentored them in building and deploying live 
              projects, maintaining a proactive approach to all tasks.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
