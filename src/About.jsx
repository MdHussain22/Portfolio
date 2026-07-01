function About() {
  return (
    <section id="about" className="about">

      <h2>About Me</h2>

      <p>
        Hi, I'm <strong>Md Hussain</strong>, a B.Tech Computer Science
        student passionate about Software Development,
        Data Structures & Algorithms and Web Development.
      </p>

      <p>
        I enjoy solving coding problems, building responsive web
        applications and continuously learning new technologies.
      </p>

      <div className="focus">
        <h3>Currently Focusing On</h3>

        <div className="focus-grid">
          <div className="focus-card">🚀 DSA</div>
          <div className="focus-card">🌐 React</div>
          <div className="focus-card">☕ Java</div>
          <div className="focus-card">🐍 Python</div>
          <div className="focus-card">🗄️ MySQL</div>
          <div className="focus-card">💻 Full Stack</div>
        </div>
      </div>

    </section>
  );
}

export default About;