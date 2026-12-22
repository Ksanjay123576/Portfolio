import "./Contact.scss";

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-content">
        <p className="section-title">Contact Me</p>

        <h2>Let's Work Together</h2>

        <p>
          Have a project or opportunity in mind? Feel free to get in touch
          with me. I'd be happy to connect and discuss it.
        </p>

        <div className="contact-info">
          <p>
            <strong>Email:</strong> sanjaysanjyo0300@gmail.com
          </p>

          <p>
            <strong>Phone:</strong> +91 7569303099
          </p>

          <p>
            <strong>Location:</strong> India
          </p>
        </div>

        <a
          href="mailto:sanjaysanjyo0300@gmail.com"
          className="contact-button"
        >
          Send Me an Email
        </a>

        <div className="contact-links">
          <a
            href="https://github.com/Ksanjay123576"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://crestline-web.onrender.com/"
            target="_blank"
            rel="noreferrer"
          >
            Crestline Live
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
