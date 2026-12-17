
import { useState } from "react";
import "../styles/Contact.css";
import Map from "../components/Map";

function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
    });

    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState("");

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));

        // Clear the error for the field being edited
        setErrors((prevErrors) => ({
            ...prevErrors,
            [name]: "",
        }));

        setSuccess("");
    };

    // Validate form fields
    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = "Please enter your name.";
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!formData.email.trim()) {
            newErrors.email = "Please enter your email.";
        } else if (!emailPattern.test(formData.email)) {
            newErrors.email = "Please enter a valid email address.";
        }

        // Accept a 10-digit Indian number, optionally with +91
        const phoneDigits = formData.phone.replace(/\D/g, "");

        if (!formData.phone.trim()) {
            newErrors.phone = "Please enter your phone number.";
        } else if (
            !/^(?:\+91[\s-]?)?[6-9]\d{9}$/.test(formData.phone.trim()) &&
            !/^91[6-9]\d{9}$/.test(phoneDigits)
        ) {
            newErrors.phone = "Enter a valid 10-digit Indian phone number.";
        }

        if (!formData.message.trim()) {
            newErrors.message = "Please enter a message.";
        } else if (formData.message.trim().length < 10) {
            newErrors.message = "Message must contain at least 10 characters.";
        }

        return newErrors;
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();

        const validationErrors = validateForm();

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            setSuccess("");
            return;
        }

        setErrors({});
        setSuccess(
            "Thank you! Your enquiry has passed validation. We will get back to you shortly."
        );

        setFormData({
            name: "",
            email: "",
            phone: "",
            message: "",
        });
    };

    return (
        <main className="contact-page">
            {/* Contact Hero */}
            <section className="contact-hero">
                <div className="container">
                    <span className="section-label">GET IN TOUCH</span>
                    <h1>Contact Our Team</h1>
                    <p>
                        We're here to help you take the first step
                        towards better movement and recovery.
                    </p>
                </div>
            </section>

            {/* Contact Details and Form */}
            <section className="section contact-section">
                <div className="container contact-container">

                    {/* Contact Information */}
                    <div className="contact-info">
                        <span className="section-label">CONTACT INFORMATION</span>
                        <h2>Let's Start a Conversation</h2>
                        <p>
                            Have questions about our treatments or want
                            to schedule an appointment? Get in touch
                            with our team.
                        </p>

                        <div className="contact-detail">
                            <div className="contact-icon">☎</div>
                            <div>
                                <h3>Call Us</h3>
                                <p>+91 63859 85985</p>
                            </div>
                        </div>

                        <div className="contact-detail">
                            <div className="contact-icon">✉</div>
                            <div>
                                <h3>Email Us</h3>
                                <p>physio@care.com</p>
                            </div>
                        </div>

                        <div className="contact-detail">
                            <div className="contact-icon">⌖</div>
                            <div>
                                <h3>Visit Us</h3>
                                <p>45 Wellness Avenue, Sector 18
                                    Noida, Uttar Pradesh 201301</p>
                            </div>
                        </div>

                        <div className="contact-socials">
                            <h3>Follow Us</h3>
                            <a href="https://instagram.com" target="_blank" rel="noreferrer">
                                Instagram
                            </a>
                            <a href="https://facebook.com" target="_blank" rel="noreferrer">
                                Facebook
                            </a>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="contact-form-wrapper">
                        <h2>Send an Enquiry</h2>
                        <p>Fill in the form below and let us know how we can help.</p>

                        <form onSubmit={handleSubmit} noValidate>

                            <div className="form-group">
                                <label htmlFor="name">Your Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    placeholder="Enter your full name"
                                    value={formData.name}
                                    onChange={handleChange}
                                />
                                {errors.name && (
                                    <span className="error-message">{errors.name}</span>
                                )}
                            </div>

                            <div className="form-group">
                                <label htmlFor="email">Email Address</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                                {errors.email && (
                                    <span className="error-message">{errors.email}</span>
                                )}
                            </div>

                            <div className="form-group">
                                <label htmlFor="phone">Phone Number</label>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    placeholder="Enter your phone number"
                                    value={formData.phone}
                                    onChange={handleChange}
                                />
                                {errors.phone && (
                                    <span className="error-message">{errors.phone}</span>
                                )}
                            </div>

                            <div className="form-group">
                                <label htmlFor="message">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows="5"
                                    placeholder="Write your message..."
                                    value={formData.message}
                                    onChange={handleChange}
                                />
                                {errors.message && (
                                    <span className="error-message">{errors.message}</span>
                                )}
                            </div>

                            <button type="submit" className="btn contact-submit">
                                Submit Enquiry
                            </button>

                            {success && (
                                <p className="success-message" role="status">
                                    {success}
                                </p>
                            )}
                        </form>
                    </div>
                </div>
            </section>

            {/* Clinic Location */}
            <section className="section clinic-location">
                <div className="container">
                    <span className="section-label">OUR LOCATION</span>
                    <h2>Find Our Clinic</h2>
                    <p>
                        Visit us at our physiotherapy and rehabilitation centre.
                    </p>
                    <span><Map /></span>

                </div>
            </section>
        </main>
    );
}

export default Contact;
