"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Github, Linkedin, Twitter, Mail, AlertCircle, CheckCircle } from "lucide-react";
import SectionLabel from "@/app/components/SectionLabel";
import type { ApiResponse } from "@/app/types/api";

const socialLinks = [
  { name: "GitHub", icon: Github, url: "https://github.com/yourusername" },
  { name: "LinkedIn", icon: Linkedin, url: "https://linkedin.com/in/yourusername" },
  { name: "Twitter", icon: Twitter, url: "https://twitter.com/yourusername" },
  { name: "Email", icon: Mail, url: "mailto:your@email.com" },
];

// Field-level error type
interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear field error when user starts typing
    if (errors[name as keyof FieldErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});
    setStatus({ type: null, message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data: ApiResponse = await response.json();

      if (!response.ok) {
        // Handle validation errors (400) or rate limit (429)
        if (data.errors) {
          const fieldErrors: FieldErrors = {};
          Object.entries(data.errors).forEach(([field, messages]) => {
            if (messages && messages.length > 0) {
              fieldErrors[field as keyof FieldErrors] = messages[0];
            }
          });
          setErrors(fieldErrors);
        }
        setStatus({
          type: "error",
          message: data.message || "Something went wrong",
        });
        return;
      }

      // Success!
      setStatus({ type: "success", message: data.message });
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      setStatus({
        type: "error",
        message: "Network error. Please check your connection and try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-6 max-w-3xl mx-auto">
      <div className="text-center mb-16">
        <SectionLabel number="04" label="Contact" centered />
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-bold mb-4"
        >
          Let&apos;s Build Something
          <br />
          <span className="text-gradient">Extraordinary</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-muted leading-relaxed"
        >
          Have a project in mind? Want to collaborate? Or just want to talk about the
          future of AI and web dev?
        </motion.p>
      </div>

      {/* Status Message */}
      {status.type && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`mb-6 p-4 rounded-xl flex items-center gap-3 ${
            status.type === "success"
              ? "bg-green-500/10 border border-green-500/30 text-green-400"
              : "bg-red-500/10 border border-red-500/30 text-red-400"
          }`}
        >
          {status.type === "success" ? (
            <CheckCircle size={20} />
          ) : (
            <AlertCircle size={20} />
          )}
          <span className="text-sm font-medium">{status.message}</span>
        </motion.div>
      )}

      <motion.form
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6 }}
        onSubmit={handleSubmit}
        className="space-y-6"
        noValidate
      >
        {/* Name Field */}
        <div>
          <label className="block text-sm text-muted mb-2">Your Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="John Doe"
            className={`w-full px-4 py-3 bg-surface border rounded-xl text-text font-sans placeholder:text-muted/50 focus:shadow-[0_0_20px_rgba(6,182,212,0.1)] transition-all outline-none ${
              errors.name
                ? "border-red-500/50 focus:border-red-500"
                : "border-border focus:border-primary"
            }`}
          />
          {errors.name && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-2 text-sm text-red-400 flex items-center gap-1"
            >
              <AlertCircle size={14} />
              {errors.name}
            </motion.p>
          )}
        </div>

        {/* Email Field */}
        <div>
          <label className="block text-sm text-muted mb-2">Email Address</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="john@example.com"
            className={`w-full px-4 py-3 bg-surface border rounded-xl text-text font-sans placeholder:text-muted/50 focus:shadow-[0_0_20px_rgba(6,182,212,0.1)] transition-all outline-none ${
              errors.email
                ? "border-red-500/50 focus:border-red-500"
                : "border-border focus:border-primary"
            }`}
          />
          {errors.email && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-2 text-sm text-red-400 flex items-center gap-1"
            >
              <AlertCircle size={14} />
              {errors.email}
            </motion.p>
          )}
        </div>

        {/* Message Field */}
        <div>
          <label className="block text-sm text-muted mb-2">Message</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={5}
            placeholder="Tell me about your project..."
            className={`w-full px-4 py-3 bg-surface border rounded-xl text-text font-sans placeholder:text-muted/50 focus:shadow-[0_0_20px_rgba(6,182,212,0.1)] transition-all outline-none resize-y min-h-[120px] ${
              errors.message
                ? "border-red-500/50 focus:border-red-500"
                : "border-border focus:border-primary"
            }`}
          />
          {errors.message && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-2 text-sm text-red-400 flex items-center gap-1"
            >
              <AlertCircle size={14} />
              {errors.message}
            </motion.p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-4 bg-primary text-black font-semibold rounded-xl hover:-translate-y-0.5 transition-all duration-300 hover:shadow-[0_0_50px_rgba(6,182,212,0.4)] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <>
              <span className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
              Sending...
            </>
          ) : (
            <>
              Send Message
              <Send size={18} />
            </>
          )}
        </button>
      </motion.form>

      {/* Social Links */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="flex justify-center gap-4 mt-12"
      >
        {socialLinks.map((link) => (
          <a
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 glass rounded-xl flex items-center justify-center text-muted hover:text-primary hover:border-primary hover:-translate-y-1 transition-all duration-300 hover:shadow-[0_10px_20px_rgba(6,182,212,0.1)]"
            title={link.name}
          >
            <link.icon size={20} />
          </a>
        ))}
      </motion.div>
    </section>
  );
}
