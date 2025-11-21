export default function Home() {
  return (
    <div className="container">
      <section className="hero">
        <h1>Faraz Murtaza</h1>
        <p>Software Engineer & Developer</p>
      </section>

      <div className="cards">
        <div className="card">
          <h2>About Me</h2>
          <p>
            Passionate software engineer with expertise in building modern web applications.
            I love creating elegant solutions to complex problems and continuously learning
            new technologies to stay at the forefront of software development.
          </p>
        </div>

        <div className="card">
          <h2>Skills & Expertise</h2>
          <div className="skills">
            <span className="skill-tag">JavaScript</span>
            <span className="skill-tag">TypeScript</span>
            <span className="skill-tag">React</span>
            <span className="skill-tag">Next.js</span>
            <span className="skill-tag">Node.js</span>
            <span className="skill-tag">Python</span>
            <span className="skill-tag">Git</span>
            <span className="skill-tag">Cloud</span>
          </div>
        </div>

        <div className="card">
          <h2>Projects</h2>
          <p>
            I work on various projects ranging from web applications to automation tools.
            My focus is on writing clean, maintainable code and delivering exceptional
            user experiences. Always exploring new technologies and best practices.
          </p>
        </div>
      </div>

      <div className="contact">
        <h2>Get In Touch</h2>
        <p>
          <a href="mailto:faraz@example.com">faraz@example.com</a>
        </p>
      </div>
    </div>
  )
}
