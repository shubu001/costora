import { useState } from "react";
import { submitLead } from "../lib/leadService";
import { sendLeadEmail } from "../lib/emailService";
import "./LeadCapture.css";

export default function LeadCapture() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    monthlyRequests: "",
    provider: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSuccess("");
    setError("");

    if (form.name.trim().length < 2) {
      setError("Please enter a valid name.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    if (
      form.monthlyRequests &&
      (!Number.isSafeInteger(Number(form.monthlyRequests)) ||
        Number(form.monthlyRequests) <= 0)
    ) {
      setError("Monthly requests must be a positive whole number.");
      return;
    }

    setLoading(true);

    const lead = {
      name: form.name.trim(),
      email: form.email.trim(),
      company: form.company,
      monthlyRequests: form.monthlyRequests
        ? Number(form.monthlyRequests)
        : undefined,
      provider: form.provider,
      message: form.message,
    };

    try {
      // First save the lead in Supabase.
      await submitLead(lead);

      // Then send the email notification through the backend.
      let emailSent = true;

      try {
        await sendLeadEmail(lead);
      } catch (emailError) {
        emailSent = false;
        console.error("Lead saved, but email notification failed:", emailError);
      }

      setSuccess(
        emailSent
          ? "Your enquiry has been submitted successfully!"
          : "Your enquiry was saved successfully, but the email notification could not be sent."
      );

      setForm({
        name: "",
        email: "",
        company: "",
        monthlyRequests: "",
        provider: "",
        message: "",
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="lead-section" id="contact">
      <div className="lead-container">
        <div className="lead-heading">
          <span className="lead-tag">LET'S CONNECT</span>
          <h2>Let's Optimize Your AI Costs</h2>
          <p>
            Tell us a little about your AI workload. We'll use your feedback
            to understand how Costora can help.
          </p>
        </div>

        <form className="lead-form" onSubmit={handleSubmit}>
          <div className="lead-grid">
            <label>
              Full Name *
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                minLength={2}
                maxLength={100}
                required
              />
            </label>

            <label>
              Email Address *
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                maxLength={254}
                required
              />
            </label>

            <label>
              Company
              <input
                name="company"
                value={form.company}
                onChange={handleChange}
                placeholder="Company name"
                maxLength={150}
              />
            </label>

            <label>
              Monthly API Requests
              <input
                type="number"
                name="monthlyRequests"
                value={form.monthlyRequests}
                onChange={handleChange}
                placeholder="e.g. 100000"
                min="1"
                step="1"
              />
            </label>

            <label className="lead-full">
              Primary AI Provider
              <select
                name="provider"
                value={form.provider}
                onChange={handleChange}
              >
                <option value="">Select provider</option>
                <option value="OpenAI">OpenAI</option>
                <option value="Anthropic">Anthropic</option>
                <option value="Google Gemini">Google Gemini</option>
                <option value="Mistral">Mistral</option>
                <option value="DeepSeek">DeepSeek</option>
                <option value="Hosted Open-Weight">Hosted Open-Weight</option>
                <option value="Other">Other</option>
              </select>
            </label>

            <label className="lead-full">
              Tell us about your requirements
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Describe your AI workload or cost challenges..."
                rows={4}
                maxLength={2000}
              />
            </label>
          </div>

          {error && <p className="lead-error" role="alert">{error}</p>}
          {success && <p className="lead-success" role="status">{success}</p>}

          <button type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Submit Enquiry"}
          </button>

          <small>Your information will be used to respond to your enquiry.</small>
        </form>
      </div>
    </section>
  );
}