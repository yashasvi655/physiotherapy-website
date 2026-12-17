
import { Link } from "react-router-dom";
import ServiceCard from "../components/ServiceCard";
import AppointmentCTA from "../components/AppointmentCTA";
import "../styles/Home.css";
import "../styles/About.css";


const expertise = [
  {
    number: "01",
    title: "Orthopedic Physiotherapy",
    description:
      "Support for joint pain, muscle problems, back pain and mobility difficulties.",
    icon: "🦴",
  },
  {
    number: "02",
    title: "Sports Injury Rehabilitation",
    description:
      "Rehabilitation support to help athletes recover strength, movement and function.",
    icon: "🏃",
  },
  {
    number: "03",
    title: "Neurological Rehabilitation",
    description:
      "Movement and functional rehabilitation for people with neurological conditions.",
    icon: "🧠",
  },
  {
    number: "04",
    title: "Post-operative Recovery",
    description:
      "Guided rehabilitation to help patients rebuild mobility and strength after surgery.",
    icon: "💪",
  },
];

const treatmentMethods = [
  {
    number: "01",
    title: "Initial Assessment",
    description:
      "We understand your symptoms, movement, medical history and recovery goals.",
  },
  {
    number: "02",
    title: "Personalized Plan",
    description:
      "We create a treatment plan based on your individual needs and condition.",
  },
  {
    number: "03",
    title: "Guided Treatment",
    description:
      "We use appropriate physiotherapy techniques and exercises to support recovery.",
  },
  {
    number: "04",
    title: "Progress & Recovery",
    description:
      "We monitor your progress and adjust your plan as your needs change.",
  },
];

const reasons = [
  {
    title: "Individual Treatment Plans",
    description:
      "Care plans designed around each patient's condition and goals.",
  },
  {
    title: "Patient-focused Approach",
    description:
      "We value communication, comfort and patient participation.",
  },
  {
    title: "Evidence-informed Care",
    description:
      "Treatment decisions are guided by appropriate clinical knowledge and assessment.",
  },
  {
    title: "Focus on Functional Movement",
    description:
      "We aim to help patients improve movement and everyday activities.",
  },
];

function About() {
  return (
    <main className="about-page">
      {/* 01 ABOUT HERO */}
      <section className="about-hero">
        <div className="container about-hero-container">
          <div className="about-hero-content">
            <span className="section-label">ABOUT PHYSIOCARE</span>

            <h1>
              Helping You Move
              <span> Without Limits</span>
            </h1>

            <p>
              We believe in personalized care, evidence-based treatment
              and helping every patient regain confidence in movement.
            </p>

            <Link to="/contact" className="btn">
              Get in Touch
            </Link>
          </div>

          <div className="about-hero-image">
            <img
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1000"
              alt="Healthcare professional providing patient care"
            />
          </div>
        </div>
      </section>

      {/* 02 MISSION AND VISION */}
      <section className="section mission-section">
        <div className="container">
          <div className="section-heading">
            <span className="section-label">WHAT GUIDES US</span>
            <h2>Our Mission & Vision</h2>
            <p>
              Our goal is to make quality rehabilitation care
              accessible, personal and focused on better movement.
            </p>
          </div>

          <div className="mission-grid">
            <div className="mission-card">
              <span className="mission-number">01</span>
              <h3>Our Mission</h3>
              <p>
                To deliver quality rehabilitation and patient-centered
                care through personalized treatment and guidance.
              </p>
            </div>

            <div className="mission-card">
              <span className="mission-number">02</span>
              <h3>Our Vision</h3>
              <p>
                To promote healthier and more active lives by helping
                people improve their movement and physical function.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 03 EXPERIENCE AND EXPERTISE */}
      <section className="section expertise-section">
        <div className="container">
          <div className="section-heading">
            <span className="section-label">OUR EXPERTISE</span>
            <h2>Care That Focuses on Your Needs</h2>
            <p>
              Explore the areas of physiotherapy and rehabilitation
              that PhysioCare focuses on.
            </p>
          </div>

          <div className="expertise-grid">
            {expertise.map((service) => (
              <ServiceCard key={service.number} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* 04 TREATMENT METHODS */}
      <section className="section treatment-section">
        <div className="container">
          <div className="section-heading">
            <span className="section-label">OUR TREATMENT METHODS</span>
            <h2>A Clear Path Towards Recovery</h2>
            <p>
              We follow a structured approach that keeps your
              condition, comfort and progress in focus.
            </p>
          </div>

          <div className="treatment-grid">
            {treatmentMethods.map((method) => (
              <div className="treatment-card" key={method.number}>
                <span className="treatment-number">{method.number}</span>
                <h3>{method.title}</h3>
                <p>{method.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05 WHY CHOOSE US */}
      <section className="section why-section">
        <div className="container why-container">
          <div className="why-image">
            <img
              src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=1000"
              alt="Modern healthcare facility"
            />
          </div>

          <div className="why-content">
            <span className="section-label">WHY CHOOSE US?</span>
            <h2>Your Care, Our Priority</h2>

            <p>
              Every patient's needs are different. Our approach
              focuses on understanding those needs and supporting
              progress through appropriate rehabilitation care.
            </p>

            <div className="reasons-list">
              {reasons.map((reason, index) => (
                <div className="reason-item" key={reason.title}>
                  <span className="reason-check">✓</span>
                  <div>
                    <h3>{reason.title}</h3>
                    <p>{reason.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 06 FACILITIES */}
      <section className="section facilities-section">
        <div className="container">
          <div className="section-heading">
            <span className="section-label">OUR FACILITIES</span>
            <h2>A Comfortable Space for Your Recovery</h2>
            <p>
              A welcoming environment where patients can focus
              on their rehabilitation journey.
            </p>
          </div>

          <div className="about-facilities-grid">
            <div className="facility-item">
              <img
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800"
                alt="Physiotherapy treatment area"
              />
              <h3>Personalized Care</h3>
            </div>

            <div className="facility-item">
              <img
                src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800"
                alt="Exercise and fitness equipment"
              />
              <h3>Movement & Exercise</h3>
            </div>

            <div className="facility-item">
              <img
                src="https://images.unsplash.com/photo-1584515933487-779824d29309?w=800"
                alt="Healthcare professional assisting a patient"
              />
              <h3>Patient Support</h3>
            </div>
          </div>
        </div>
      </section>

      {/* 07 APPOINTMENT CTA */}
      <AppointmentCTA />
    </main>
  );
}

export default About;
