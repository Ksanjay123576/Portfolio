import "./About.scss";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-content">
        <p className="section-title">About Me</p>

        <h2>I'm a passionate Python Full Stack Developer</h2>

        <p>
          I am a motivated developer who enjoys building modern and
          user-friendly web applications. I like working across the whole stack
          — designing clean Django models and REST APIs on the backend, and
          crafting responsive React interfaces on the frontend.
        </p>

        <p>
          My toolkit includes Python, Django, Django REST Framework, SQL,
          JavaScript, React and Git. I care about readable code, secure
          authentication, well-structured databases and interfaces that feel
          fast and simple to use.
        </p>

        <p>
          I recently built Crestline, an AI-assisted job search and
          career-preparation platform that combines live job data, resume
          analysis and application tracking in one place.
        </p>

        <div className="about-highlights">
          <span>REST APIs</span>
          <span>Django ORM</span>
          <span>JWT Authentication</span>
          <span>Responsive UI</span>
          <span>Git Workflow</span>
        </div>
      </div>
    </section>
  );
}

export default About;
