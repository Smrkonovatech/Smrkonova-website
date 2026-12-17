"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { trackFormSubmission } from "@/lib/analytics";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [mounted, setMounted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close on Escape key and handle scroll lock
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
      setErrorMessage(null);
      setLoading(false);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !mounted) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    try {
      const res = await fetch('https://formsubmit.co/ajax/marketing@smrkonova.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        signal: controller.signal,
        body: JSON.stringify({
          _subject: `New Lead: ${formData.name.trim()} (Direct Transmission)`,
          _template: 'table',
          _captcha: 'false',
          'Full Name': formData.name.trim(),
          'Email': formData.email.trim(),
          'Project Brief': formData.message.trim(),
        }),
      });
      const result = await res.json().catch(() => ({}));
      const isSuccess = res.ok && result.success !== 'false' && result.success !== false;

      if (isSuccess) {
        trackFormSubmission("contact_modal", "success");
        setSubmitted(true);
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => {
          setSubmitted(false);
          onClose();
        }, 2400);
      } else {
        trackFormSubmission("contact_modal", "error");
        setErrorMessage(
          typeof result.message === "string" && result.message.trim()
            ? result.message
            : "Unable to send right now. Please try again or email us directly below."
        );
      }
    } catch (err) {
      trackFormSubmission("contact_modal", "error");
      const isTimeout = err instanceof DOMException && err.name === "AbortError";
      setErrorMessage(
        isTimeout
          ? "Request timed out while contacting the mail server. Please retry or send via email below."
          : "Network error while sending your message. Please retry or email us directly below."
      );
    } finally {
      clearTimeout(timeoutId);
      setLoading(false);
    }
  };

  const mailtoHref = `mailto:marketing@smrkonova.com?subject=${encodeURIComponent(
    `New Lead: ${formData.name.trim() || "Website Inquiry"}`
  )}&body=${encodeURIComponent(
    `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\nProject Brief:\n${formData.message.trim()}`
  )}`;

  const modalContent = (
    <div
      className="contact-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
    >
      <div
        className="contact-modal-card"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          className="contact-modal-close"
          onClick={onClose}
          aria-label="Close dialog"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {submitted ? (
          <div className="contact-success-state">
            <div className="contact-success-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h3 className="contact-success-title">TRANSMISSION RECEIVED</h3>
            <p className="contact-success-desc">
              Thank you for reaching out. Our team will review your project and get in touch within 24 hours.
            </p>
          </div>
        ) : (
          <>
            <div className="contact-modal-header">
              <span className="contact-pill">DIRECT TRANSMISSION</span>
              <h3 id="contact-modal-title" className="contact-modal-title">
                BUILD SOMETHING EXTRAORDINARY
              </h3>
              <p className="contact-modal-subtitle">
                Have an ambitious idea? Share your vision with our team.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="contact-name">YOUR NAME</label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  placeholder="e.g. Alex Vance"
                  value={formData.name}
                  onChange={(e) => {
                    if (errorMessage) setErrorMessage(null);
                    setFormData({ ...formData, name: e.target.value });
                  }}
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email">WORK EMAIL</label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  placeholder="alex@company.com"
                  value={formData.email}
                  onChange={(e) => {
                    if (errorMessage) setErrorMessage(null);
                    setFormData({ ...formData, email: e.target.value });
                  }}
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-message">PROJECT BRIEF</label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  placeholder="Tell us about what you want to engineer..."
                  value={formData.message}
                  onChange={(e) => {
                    if (errorMessage) setErrorMessage(null);
                    setFormData({ ...formData, message: e.target.value });
                  }}
                />
              </div>

              {errorMessage && (
                <div
                  role="alert"
                  className="rounded-lg border border-red-400/30 bg-red-500/10 px-3.5 py-2.5 text-xs leading-relaxed text-red-200"
                >
                  <p>{errorMessage}</p>
                  <a
                    href={mailtoHref}
                    className="mt-1.5 inline-block font-medium text-white underline underline-offset-2 hover:text-white/80"
                  >
                    Send directly via email app →
                  </a>
                </div>
              )}

              <button
                type="submit"
                className="contact-submit-btn disabled:opacity-60 disabled:cursor-not-allowed"
                disabled={loading}
              >
                <span>{loading ? "TRANSMITTING..." : errorMessage ? "RETRY TRANSMISSION" : "SEND TRANSMISSION"}</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>
            </form>

            <div className="contact-direct-links">
              <span>Or reach out directly: </span>
              <a href="mailto:hello@smrkonova.com" className="contact-email-link">
                hello@smrkonova.com
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default ContactModal;

