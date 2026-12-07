"use client";

import React, { useRef, useState } from "react";
import type { Editor } from "@tiptap/react";
import { CheckCircle2, Mail, MapPin, Phone, Send } from "lucide-react";
import { Button } from "../Ui/Buttons/Button";
import Description from "../Ui/Descriptions/Description";
import Reveal from "../Ui/Reveal/Reveal";
import Tagline from "../Ui/Taglines/Tagline";
import Title from "../Ui/Titles/Title";
import MessageEditor from "./MessageEditor";
import styles from "./Contact.module.css";

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });
    const [messageEmpty, setMessageEmpty] = useState(true);
    const [messageError, setMessageError] = useState("");
    const [submitted, setSubmitted] = useState(false);
    const messageEditorRef = useRef<Editor | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (submitted) setSubmitted(false);
    };

    const handleMessageChange = (html: string, isEmpty: boolean) => {
        setFormData((prev) => ({ ...prev, message: html }));
        setMessageEmpty(isEmpty);
        if (!isEmpty && messageError) {
            setMessageError("");
        }
        if (submitted) setSubmitted(false);
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (messageEmpty) {
            setMessageError("Please enter your message before submitting.");
            messageEditorRef.current?.commands.focus();
            return;
        }
        setMessageError("");
        setSubmitted(true);
        setFormData({ name: "", email: "", message: "" });
        setMessageEmpty(true);
    };

    return (
        <section
            id="contact"
            className={`full-bleed ${styles.section}`}
            aria-labelledby="contact-heading"
        >
            <div className={styles.inner}>
                <Reveal direction="left" className={styles.formColumn}>
                    <form className={styles.form} onSubmit={handleSubmit}>
                        <div className={styles.field}>
                            <label htmlFor="contact-name" className={styles.label}>
                                Name<span className={styles.required} aria-hidden="true">*</span>
                            </label>
                            <input
                                id="contact-name"
                                name="name"
                                type="text"
                                autoComplete="name"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your full name"
                                className={styles.input}
                            />
                        </div>

                        <div className={styles.field}>
                            <label htmlFor="contact-email" className={styles.label}>
                                Email Address
                                <span className={styles.required} aria-hidden="true">*</span>
                            </label>
                            <input
                                id="contact-email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter your valid email address"
                                className={styles.input}
                            />
                        </div>

                        <div className={styles.field}>
                            <label
                                id="contact-message-label"
                                htmlFor="contact-message"
                                className={styles.label}
                                onClick={() => messageEditorRef.current?.commands.focus()}
                            >
                                Your message
                                <span className={styles.required} aria-hidden="true">*</span>
                            </label>
                            <MessageEditor
                                id="contact-message"
                                labelId="contact-message-label"
                                value={formData.message}
                                required
                                hasError={Boolean(messageError)}
                                describedBy={messageError ? "contact-message-error" : undefined}
                                onChange={handleMessageChange}
                                editorRef={messageEditorRef}
                            />
                            {messageError && (
                                <p id="contact-message-error" className={styles.fieldError} role="alert">
                                    {messageError}
                                </p>
                            )}
                        </div>

                        <div className={styles.actions}>
                            <Button
                                type="submit"
                                appearance="primary"
                                size="md"
                                iconRight={<Send size={15} aria-hidden="true" />}
                                className={styles.submitButton}
                            >
                                Submit
                            </Button>

                            {submitted && (
                                <p className={styles.successMessage} role="status">
                                    <CheckCircle2 size={16} aria-hidden="true" />
                                    <span>Thanks for reaching out! I&apos;ll get back to you soon.</span>
                                </p>
                            )}
                        </div>
                    </form>
                </Reveal>

                <Reveal direction="right" delay={120} className={styles.infoColumn}>
                    <Tagline style={{ marginBottom: "var(--space-sm)" }}>
                        Connect With Me
                    </Tagline>
                    <Title id="contact-heading" style={{ marginBottom: "var(--space-sm)" }}>
                        Big Idea or Small, Let&apos;s Make It Happen.
                    </Title>
                    <Description style={{ marginBottom: "var(--space-md)" }}>
                        Have a project in mind, a question, or just want to say hello? Drop a message and let&apos;s turn your ideas into practical, well-built web solutions.
                    </Description>

                    <ul className={styles.contactDetails}>
                        <li className={styles.detailItem}>
                            <MapPin size={16} aria-hidden="true" className={styles.detailIcon} />
                            <span>Lumbini Province, Tamghas Gulmi, Nepal</span>
                        </li>
                        <li className={styles.detailItem}>
                            <Phone size={16} aria-hidden="true" className={styles.detailIcon} />
                            <a href="tel:+9779841834500" className={styles.detailLink}>
                                +977-9841834500
                            </a>
                        </li>
                        <li className={styles.detailItem}>
                            <Mail size={16} aria-hidden="true" className={styles.detailIcon} />
                            <a href="mailto:apanthi21@gmail.com" className={styles.detailLink}>
                                apanthi21@gmail.com
                            </a>
                        </li>
                    </ul>
                </Reveal>
            </div>
        </section>
    );
}
