
import Hero from "../components/Hero";
import ServiceCard from "../components/ServiceCard";
import DoctorCard from "../components/DoctorCard";
import Testimonial from "../components/Testimonial";
import AppointmentCTA from "../components/AppointmentCTA";
import { Link } from "react-router-dom";

import "../styles/Home.css";

function Home() {

  // SERVICES DATA
  const services = [
    {
      number: "01",
      icon: "✚",
      title: "Pain Management",
      description:
        "Personalized care for back pain, neck pain and joint problems."
    },
    {
      number: "02",
      icon: "⚡",
      title: "Sports Rehabilitation",
      description:
        "Recover from sports injuries and return to your active lifestyle."
    },
    {
      number: "03",
      icon: "♡",
      title: "Neuro Rehabilitation",
      description:
        "Specialized rehabilitation to improve movement and coordination."
    },
    {
      number: "04",
      icon: "✦",
      title: "Post-Surgical Rehab",
      description:
        "Guided recovery and exercises after surgical procedures."
    }
  ];

  // TREATMENT APPROACH
  const steps = [
    {
      number: "01",
      title: "Assess",
      description: "Understand your condition and movement."
    },
    {
      number: "02",
      title: "Plan",
      description: "Create a personalized treatment plan."
    },
    {
      number: "03",
      title: "Treat",
      description: "Begin guided therapy and rehabilitation."
    },
    {
      number: "04",
      title: "Recover",
      description: "Build strength and improve mobility."
    }
  ];

  // DOCTORS DATA
  const doctors = [
    {
      name: "Dr. Ananya Sharma",
      specialization: "Senior Physiotherapist",
      experience: "8+ Years",
      image:
        "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600"
    },
    {
      name: "Dr. Rahul Mehta",
      specialization: "Sports Rehabilitation Expert",
      experience: "6+ Years",
      image:
        "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600"
    }
  ];

  // TESTIMONIAL DATA
  const testimonials = [
    {
      name: "Priya Sharma",
      treatment: "Pain Management",
      review:
        "The treatment and guidance made my recovery journey much easier. The team was professional and supportive."
    },
    {
      name: "Amit Verma",
      treatment: "Sports Rehabilitation",
      review:
        "A very professional experience. The exercises and personalized guidance helped me improve my mobility."
    },
    {
      name: "Neha Singh",
      treatment: "Post-Surgical Rehabilitation",
      review:
        "I really appreciated the attention and care throughout my rehabilitation sessions."
    }
  ];

  return (
    <>
      {/* 01 HERO */}
      <Hero />

      
{/* 02 ABOUT */}
<section className="section about-section">
  <div className="container about-container">

    <div className="about-image">
      <img
        src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=900"
        alt="Healthcare professional providing patient care"
      />
    </div>

    <div className="about-content">
      <span className="section-label">
        ABOUT PHYSIOCARE
      </span>

      <h2>
        Helping You Move Towards a Better Life
      </h2>

      <p>
        At PhysioCare, we believe that everyone deserves
        to live an active and healthy life.
      </p>

      <p>
        Our approach focuses on understanding individual
        needs and providing personalized physiotherapy
        and rehabilitation care.
      </p>

      <Link to="/about" className="text-link">
        Discover More →
      </Link>
    </div>

  </div>
</section>


      {/* 03 SERVICES */}
      <section className="section services-section">
        <div className="container">

          <div className="section-heading">
            <span className="section-label">WHAT WE OFFER</span>
            <h2>Our Physiotherapy Services</h2>
            <p>
              Personalized treatments designed to help
              you move better and feel stronger.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service) => (
              <ServiceCard
                key={service.number}
                {...service}
              />
            ))}
          </div>

        </div>
      </section>

      {/* 04 TREATMENT APPROACH */}
      <section className="section approach-section">
        <div className="container">

          <div className="section-heading">
            <span className="section-label">HOW WE WORK</span>
            <h2>Your Recovery, Step by Step</h2>
          </div>

          <div className="approach-grid">
            {steps.map((step) => (
              <div className="approach-card" key={step.number}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 05 EXPERTS */}
      <section className="section doctors-section">
        <div className="container">

          <div className="section-heading">
            <span className="section-label">OUR TEAM</span>
            <h2>Meet Our Experts</h2>
            <p>
              Dedicated professionals focused on your
              health and recovery.
            </p>
          </div>

          <div className="doctors-grid">
            {doctors.map((doctor) => (
              <DoctorCard
                key={doctor.name}
                {...doctor}
              />
            ))}
          </div>

        </div>
      </section>

      {/* 06 TESTIMONIALS */}
      <section className="section testimonials-section">
        <div className="container">

          <div className="section-heading">
            <span className="section-label">PATIENT STORIES</span>
            <h2>What Our Patients Say</h2>
          </div>

          <div className="testimonials-grid">
            {testimonials.map((item) => (
              <Testimonial
                key={item.name}
                {...item}
              />
            ))}
          </div>

        </div>
      </section>

      {/* 07 FACILITIES */}
      <section className="section facilities-section">
        <div className="container facilities-container">

          <div className="facilities-content">
            <span className="section-label">OUR FACILITIES</span>

            <h2>
              A Comfortable Space for Your Recovery
            </h2>

            <p>
              Our clinic is designed to provide a welcoming
              environment for physiotherapy, rehabilitation
              and guided movement.
            </p>
          </div>

          <div className="facilities-image">
            <img
              src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=1000"
              alt="Modern healthcare facility"
            />
          </div>

        </div>
      </section>

      {/* 08 APPOINTMENT */}
      <AppointmentCTA />

    </>
  );
}

export default Home;
