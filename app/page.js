
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <nav className={styles.navbar}>
        <h2>CloudNova</h2>
        <div>
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className={styles.hero} id="home">
        <p className={styles.tagline}>CLOUD & DIGITAL ENGINEERING</p>
        <h1>Technology that moves your business forward.</h1>
        <p>
          Build reliable infrastructure, modern applications
          and automated delivery pipelines with CloudNova.
        </p>
        <a className={styles.cta} href="#contact">Talk to our team</a>
      </section>

      <section className={styles.services} id="services">
        <h2>What We Do</h2>
        <div className={styles.serviceGrid}>
          <div className={styles.serviceCard}>
            <h3>Cloud Infrastructure</h3>
            <p>Scalable cloud environments, deployment and infrastructure management.</p>
          </div>
          <div className={styles.serviceCard}>
            <h3>Web Development</h3>
            <p>Modern websites and applications built for performance and usability.</p>
          </div>
          <div className={styles.serviceCard}>
            <h3>DevOps & Automation</h3>
            <p>CI/CD pipelines, deployment automation and operational efficiency.</p>
          </div>
        </div>
      </section>

      <section className={styles.about} id="about">
        <h2>Engineering better digital experiences</h2>
        <p>
          We bring cloud, software development and automation together
          to help businesses build and operate digital products confidently.
        </p>
      </section>

      <section className={styles.contact} id="contact">
        <h2>Have a project in mind?</h2>
        <p>Let's discuss how technology can help your business.</p>
        <a href="mailto:hello@cloudnova.example">Get in touch</a>
      </section>

      <footer className={styles.footer}>
        © 2026 CloudNova. All rights reserved.
      </footer>
    </div>
  );
}
