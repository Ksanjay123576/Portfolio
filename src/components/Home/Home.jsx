import "./Home.scss";
import portfolioImage from "../../assets/portfolio-image.png";

function Home() {
  return (
    <section className="home" id="home">
      <div className="home-content">
        <h1>Hii I'm Sanjay</h1>

        <h2>
          Passionate <span>Python Full Stack Developer</span>
        </h2>

        <p>
          I build responsive and user-friendly web applications using Python,
          Django, React, and modern web technologies.
        </p>

        <a href="#contact" className="contact-button">
          Contact Me
        </a>
      </div>

      <div className="home-image">
        <img src={portfolioImage} alt="Sanjay portfolio" />
      </div>
    </section>
  );
}

export default Home;
