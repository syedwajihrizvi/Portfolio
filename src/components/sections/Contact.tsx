import { useState } from "react";
import emailjs from "@emailjs/browser";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "framer-motion";
import { FiCheckCircle, FiDownload, FiGithub, FiLinkedin, FiSend, FiAlertCircle } from "react-icons/fi";
import { site } from "../../data/site";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

const emailSchema = z.object({
  firstName: z.string().min(2, { message: "At least 2 characters." }).max(255),
  lastName: z.string().min(2, { message: "At least 2 characters." }).max(255),
  message: z.string().min(3, { message: "Say a little more." }),
});

type EmailType = z.infer<typeof emailSchema>;
type Status = "idle" | "sending" | "sent" | "error";

function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EmailType>({ resolver: zodResolver(emailSchema) });

  const sendEmail = (data: EmailType) => {
    setStatus("sending");
    const formData = { from_name: `${data.firstName} ${data.lastName}`, to_name: "Syed Rizvi", message: data.message };
    emailjs
      .send("service_zvpui4q", "template_6ompzns", formData, "GJq-xMOH-W6Zl2iFC")
      .then(() => {
        setStatus("sent");
        reset();
      })
      .catch(() => setStatus("error"));
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <SectionHeading index="06" label="contact" title="Let's build something" />

        <div className="contact">
          <Reveal className="contact__intro">
            <p>
              Whether it's a robotics role, a research collaboration, or a product idea, my inbox is open. Send a
              message and I'll get back to you.
            </p>
            <div className="contact__links">
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="contact-link card">
                <FiLinkedin /> <span>LinkedIn</span>
              </a>
              <a href={site.github} target="_blank" rel="noopener noreferrer" className="contact-link card">
                <FiGithub /> <span>GitHub</span>
              </a>
              <a href={site.resume} target="_blank" rel="noopener noreferrer" className="contact-link card">
                <FiDownload /> <span>Resume</span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form className="contact__form card" onSubmit={handleSubmit(sendEmail)} noValidate>
              <div className="form-row">
                <label className="field">
                  <span className="field__label">First name</span>
                  <input {...register("firstName")} autoComplete="given-name" aria-invalid={!!errors.firstName} />
                  {errors.firstName && <span className="field__error">{errors.firstName.message}</span>}
                </label>
                <label className="field">
                  <span className="field__label">Last name</span>
                  <input {...register("lastName")} autoComplete="family-name" aria-invalid={!!errors.lastName} />
                  {errors.lastName && <span className="field__error">{errors.lastName.message}</span>}
                </label>
              </div>
              <label className="field">
                <span className="field__label">Message</span>
                <textarea rows={6} {...register("message")} aria-invalid={!!errors.message} />
                {errors.message && <span className="field__error">{errors.message.message}</span>}
              </label>

              <div className="contact__submit">
                <button type="submit" className="btn btn--primary" disabled={status === "sending"}>
                  {status === "sending" ? "Sending…" : "Send message"} <FiSend />
                </button>
                <AnimatePresence mode="wait">
                  {status === "sent" && (
                    <motion.span key="ok" className="form-status form-status--ok" initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}>
                      <FiCheckCircle /> Message sent. Thanks!
                    </motion.span>
                  )}
                  {status === "error" && (
                    <motion.span key="err" className="form-status form-status--err" initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}>
                      <FiAlertCircle /> Something went wrong. Try LinkedIn instead.
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default Contact;
