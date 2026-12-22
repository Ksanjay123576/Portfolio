import "./Skills.scss";

const skills = [
  { name: "Python", level: 95 },
  { name: "Django", level: 90 },
  { name: "HTML", level: 95 },
  { name: "CSS", level: 95 },
  { name: "JavaScript", level: 90 },
  { name: "React", level: 90 },
  { name: "SQL", level: 95 },
  { name: "Git", level: 95 },
];

function Skills() {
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
            <div className="skill-card" key={skill.name}>
              <div className="skill-header">
                <span className="skill-name">{skill.name}</span>
                <span className="skill-percent">{skill.level}%</span>
              </div>

              <div className="skill-bar">
                <div
                  className="skill-progress"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
