import { useState } from "react";
import { motion } from "motion/react";

interface EmailSignupProps {
  variant?: "light" | "dark";
  buttonText?: string;
  placeholder?: string;
}

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export function EmailSignup({
  variant = "light",
  buttonText = "Subscribe",
  placeholder = "Enter your email",
}: EmailSignupProps) {
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot: reject silently if bot filled the hidden field
    if (honeypot) return;

    if (!EMAIL_REGEX.test(email)) {
      setStatus("error");
      setMessage("Please enter a valid email address");
      return;
    }

    setStatus("loading");

    try {
      const MAILCHIMP_URL = import.meta.env.VITE_MAILCHIMP_URL as string || "";

      if (MAILCHIMP_URL) {
        const formData = new FormData();
        formData.append("EMAIL", email);

        await fetch(MAILCHIMP_URL, {
          method: "POST",
          body: formData,
          mode: "no-cors",
        });
      } else {
        // No URL configured — simulate success so the UI works during dev
        await new Promise((resolve) => setTimeout(resolve, 800));
      }

      if (window.gtag) {
        window.gtag("event", "newsletter_signup", { method: "email" });
      }
      if (window.fbq) {
        window.fbq("track", "Lead");
      }

      setStatus("success");
      setMessage("Thank you for subscribing!");
      setEmail("");

      setTimeout(() => {
        setStatus("idle");
        setMessage("");
      }, 3000);
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");

      setTimeout(() => {
        setStatus("idle");
        setMessage("");
      }, 3000);
    }
  };

  const isDark = variant === "dark";

  if (status === "success") {
    return (
      <div role="status" aria-live="polite">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`inline-block px-8 py-4 rounded-lg ${
            isDark ? "bg-[#dae794] text-[#155079]" : "bg-[#32a3a7] text-white"
          }`}
          style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.1rem", letterSpacing: "0.05em" }}
        >
          {message}
        </motion.div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md">
      {/* Honeypot — hidden from real users */}
      <input
        type="text"
        name="website"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        style={{ position: "absolute", opacity: 0, height: 0, width: 0 }}
        aria-hidden="true"
      />
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={placeholder}
          required
          disabled={status === "loading"}
          autoComplete="email"
          aria-invalid={status === "error"}
          aria-describedby="email-error"
          className={`flex-1 px-6 py-4 rounded-lg transition-all focus:outline-none focus:ring-2 ${
            isDark
              ? "bg-white text-neutral-900 placeholder:text-neutral-400 focus:ring-[#dae794]"
              : "bg-white border-2 border-[#155079] text-neutral-900 placeholder:text-neutral-400 focus:ring-[#32a3a7]"
          } ${status === "loading" ? "opacity-50 cursor-not-allowed" : ""}`}
        />
        <button
          type="submit"
          disabled={status === "loading"}
          aria-label={status === "loading" ? "Subscribing, please wait" : undefined}
          className={`px-8 py-4 rounded-lg transition-all whitespace-nowrap uppercase tracking-wide ${
            isDark
              ? "bg-[#dae794] text-[#155079] hover:bg-[#c5d080]"
              : "bg-[#155079] text-white hover:bg-[#0f3d5c]"
          } ${status === "loading" ? "opacity-50 cursor-not-allowed" : ""}`}
          style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "1.1rem" }}
        >
          {status === "loading" ? "Subscribing..." : buttonText}
        </button>
      </div>
      {status === "error" && (
        <p id="email-error" className={`mt-3 text-sm ${isDark ? "text-red-200" : "text-red-600"}`}>
          {message}
        </p>
      )}
    </form>
  );
}
