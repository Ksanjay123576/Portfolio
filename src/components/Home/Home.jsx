import "./Home.scss";
import portfolioImage from "../../assets/portfolio-image.png";

function Home() {
  return (
    <section className="home" id="home">
      <div className="home-content">
        <p className="home-eyebrow">PYTHON FULL STACK DEVELOPER</p>

        <h1>Hii I'm Sanjay</h1>

        <h2>
          I build <span>fast, reliable web applications</span> that solve real
          problems.
        </h2>

        <p>
          From Django REST APIs and secure authentication to responsive React
          interfaces, I turn ideas into products that are clean, scalable and
          easy to use.
        </p>

        <a href="#projects" className="home-project-link">
          Currently building Crestline — an AI career platform&nbsp;→
        </a>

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
