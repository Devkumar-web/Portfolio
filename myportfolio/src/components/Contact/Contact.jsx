import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { ArrowUpRight, Code, Github, Linkedin, Send } from "lucide-react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export const Contact = () => {
  const form = useRef(null);
  const [isSending, setIsSending] = useState(false);

  const sendEmail = async (event) => {
    event.preventDefault();
    if (!form.current || isSending) return;

    setIsSending(true);
    try {
      await emailjs.sendForm(
        "service_fepfmm8",
        "template_q5n3e8s",
        form.current,
        "lqZc4Sw061CUjhU2l"
      );
      form.current.reset();
      toast.success("Message sent successfully.", { theme: "dark" });
    } catch (error) {
      console.error("Error sending message:", error);
      toast.error("Could not send your message. Please try again.", { theme: "dark" });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="section">
      <ToastContainer position="top-right" autoClose={3000} />
      <div className="page-width">
        <div className="section-heading">
          <div>
            <span className="section-index">04 / CONTACT</span>
            <h2 className="section-title">Have a useful problem to solve?</h2>
            <p className="section-lead">
              I’m open to software engineering opportunities, technical discussions
              and collaborations on thoughtful engineering projects. You can also
              explore my problem-solving profile on Codolio.
            </p>
          </div>
        </div>

        <div className="contact-layout">
          <div className="contact-copy">
            <p>
              Use the contact form or connect with me through LinkedIn. You can
              also explore my code and ongoing work on GitHub.
            </p>
            <div className="contact-links">
              <a href="https://www.linkedin.com/in/here-is-dev007/" target="_blank" rel="noreferrer">
                <Linkedin size={17} /> LinkedIn <ArrowUpRight size={14} />
              </a>
              <a href="https://github.com/Devkumar-web" target="_blank" rel="noreferrer">
                <Github size={17} /> GitHub <ArrowUpRight size={14} />
              </a>
              <a href="https://codolio.com/profile/devkumar_" target="_blank" rel="noreferrer">
                <Code size={17} /> Codolio · Coding profile <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          <form ref={form} onSubmit={sendEmail} className="contact-form">
            <div className="form-field">
              <label htmlFor="contact-name">Name</label>
              <input id="contact-name" type="text" name="user_name" placeholder="Your name" required />
            </div>
            <div className="form-field">
              <label htmlFor="contact-email">Email</label>
              <input id="contact-email" type="email" name="user_email" placeholder="you@example.com" required />
            </div>
            <div className="form-field">
              <label htmlFor="contact-subject">Subject</label>
              <input id="contact-subject" type="text" name="subject" placeholder="What would you like to discuss?" required />
            </div>
            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <textarea id="contact-message" name="message" placeholder="Tell me a little about it..." required />
            </div>
            <button className="form-submit" type="submit" disabled={isSending}>
              {isSending ? "Sending..." : "Send message"} <Send size={15} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
