import "./Skills.scss";

function Skills() {
  const skills = [
    "Python",
    "Django",
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "SQL",
    "Git",
  ];

  return (
    <section className="skills" id="skills">
      <div className="skills-content">
        <p className="section-title">My Skills</p>

        <h2>Technologies I Work With</h2>

        <p className="skills-description">
          I use modern technologies to build responsive, scalable, and
          user-friendly web applications.
        </p>

        <div className="skills-list">
          {skills.map((skill) => (
            <div className="skill-card" key={skill}>
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;