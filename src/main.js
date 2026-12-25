
import './style.css'

document.querySelector('#app').innerHTML = `
  <header class="header">
    <nav class="navbar container">
      <a href="#home" class="logo">Z<span>I.</span></a>

      <div class="nav-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#experience">Experience</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  </header>

  <main>
    <section id="home" class="hero container">
      <div class="hero-content">
        <p class="eyebrow">HELLO, I'M</p>
        <h1>Zaryab <span>Iqbal</span></h1>
        <h2>BS Computer Science Student</h2>
        <p class="hero-description">
          Motivated developer passionate about creating responsive
          websites and exploring modern mobile and web technologies.
        </p>

        <div class="hero-buttons">
          <a href="#experience" class="btn primary">My Experience</a>
          <a href="#contact" class="btn secondary">Contact Me</a>
        </div>
      </div>

      <div class="hero-card">
        <div class="avatar">ZI</div>
        <h3>Zaryab Iqbal</h3>
        <p>Web Developer</p>
        <div class="card-line"></div>
        <p class="card-detail">BS Computer Science</p>
        <p class="card-detail">Riphah University, Lahore</p>
      </div>
    </section>

    <section id="about" class="section container">
      <p class="eyebrow">GET TO KNOW ME</p>
      <h2 class="section-title">About <span>Me</span></h2>

      <div class="about-box">
        <p>
          Motivated BS Computer Science student with 8 months of
          Web Development experience. Skilled in HTML, CSS, Bootstrap,
          JavaScript, PHP, and jQuery, with basic experience in Flutter,
          Firebase, AI-assisted development, Prompt Engineering, and Figma.
          Eager to learn and contribute to web and mobile application development.
        </p>
        <div class="education">
          <h3>Education</h3>
          <h4>BS Computer Science</h4>
          <p>Riphah School of Computing & Innovation, Lahore</p>
          <span>2023 – 2027</span>
        </div>
      </div>
    </section>

    <section id="skills" class="section container">
      <p class="eyebrow">WHAT I WORK WITH</p>
      <h2 class="section-title">My <span>Skills</span></h2>

      <div class="skills-grid">
        <div class="skill">HTML</div>
        <div class="skill">CSS</div>
        <div class="skill">Bootstrap</div>
        <div class="skill">JavaScript</div>
        <div class="skill">PHP</div>
        <div class="skill">jQuery</div>
        <div class="skill">Dart</div>
        <div class="skill">Flutter</div>
        <div class="skill">Firebase</div>
        <div class="skill">Responsive Web Design</div>
        <div class="skill">Figma</div>
        <div class="skill">AI-Assisted Development</div>
        <div class="skill">Prompt Engineering</div>
        <div class="skill">Teamwork & Collaboration</div>
        <div class="skill">Communication Skills</div>
      </div>
    </section>

    <section id="experience" class="section container">
      <p class="eyebrow">MY PROFESSIONAL JOURNEY</p>
      <h2 class="section-title">Work <span>Experience</span></h2>

      <div class="experience-grid">
        <article class="experience-card">
          <span class="experience-number">01</span>
          <h3>Bright Line Solution</h3>
          <p class="role">Web Development</p>
          <ul>
            <li>Developed responsive websites using HTML, CSS, Bootstrap, JavaScript, PHP, and jQuery.</li>
            <li>Developed basic Flutter applications with Firebase and Firestore integration.</li>
            <li>Created basic UI designs using Figma.</li>
            <li>Used AI tools for development and debugging.</li>
            <li>Collaborated with senior developers on assigned tasks.</li>
          </ul>
        </article>

        <article class="experience-card">
          <span class="experience-number">02</span>
          <h3>Such Chemicals</h3>
          <p class="role">Website & Customer Support</p>
          <ul>
            <li>Managed and updated the company website.</li>
            <li>Handled customer queries and provided product information.</li>
            <li>Communicated with customers and assisted with their requirements.</li>
          </ul>
        </article>
      </div>
    </section>

    <section id="contact" class="section container">
      <p class="eyebrow">LET'S CONNECT</p>
      <h2 class="section-title">Contact <span>Me</span></h2>

      <div class="contact-box">
        <p>Interested in working together or discussing an opportunity?</p>
        <a href="mailto:zaryabmalik855@gmail.com">
          zaryabmalik855@gmail.com
        </a>
        <a href="tel:+923471873586">+92 347 1873586</a>
        <p>Lahore, Pakistan</p>
      </div>
    </section>
  </main>

  <footer>
    <p>© 2026 Zaryab Iqbal. All Rights Reserved.</p>
  </footer>
`
