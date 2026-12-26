import { useState } from "react";
import { Mail, MapPin, Phone, Send, CheckCircle2 } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function ContactPage() {
  const { addToast } = useApp();
  const [form, setForm] = useState({
    name: "",
    email: "",
    topic: "Private Concierge",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setSubmitted(true);
    addToast("Concierge inquiry sent — we respond within 2 hours", "success");
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-widest text-accent font-medium">
              Concierge Desk
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink mt-1">
              Speak with our team
            </h1>
            <p className="text-sm text-muted mt-2 leading-relaxed">
              Need help planning a multi-city itinerary, submitting an architectural home, or arranging private transfers? Our desk responds daily.
            </p>
          </div>

          <div className="space-y-3 pt-2">
            {[
              { icon: Mail, label: "Email", value: "concierge@sora.demo" },
              { icon: Phone, label: "Direct Desk", value: "+1 (212) 555-0109" },
              { icon: MapPin, label: "Studio", value: "Bredgade 45, 1260 Copenhagen" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="p-4 bg-surface border border-border rounded-xl flex items-center gap-3.5"
                >
                  <div className="w-9 h-9 rounded-lg bg-card border border-border text-accent flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" strokeWidth={1.8} />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono uppercase text-muted">
                      {item.label}
                    </div>
                    <div className="text-sm font-medium text-ink">{item.value}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-7">
          {submitted ? (
            <div className="p-8 bg-card border border-border rounded-xl text-center space-y-4">
              <div className="w-12 h-12 mx-auto rounded-lg bg-success-soft text-success flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" strokeWidth={1.8} />
              </div>
              <h2 className="font-display text-2xl font-semibold text-ink">
                Inquiry received
              </h2>
              <p className="text-sm text-muted max-w-md mx-auto">
                Thank you, {form.name}. A SORA specialist will reply to{" "}
                <span className="font-mono text-ink">{form.email}</span> shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setForm({ name: "", email: "", topic: "Private Concierge", message: "" });
                }}
                className="px-4 py-2 rounded-lg border border-border text-xs font-semibold text-ink hover:border-accent cursor-pointer"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="p-6 sm:p-8 bg-card border border-border rounded-xl space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-mono uppercase text-muted mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Alex Mercer"
                    className="w-full px-3.5 py-2.5 text-sm border border-border rounded-lg focus:outline-none focus:border-accent"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono uppercase text-muted mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="alex@example.com"
                    className="w-full px-3.5 py-2.5 text-sm border border-border rounded-lg focus:outline-none focus:border-accent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase text-muted mb-1.5">
                  Inquiry Topic
                </label>
                <select
                  value={form.topic}
                  onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm border border-border rounded-lg focus:outline-none focus:border-accent"
                >
                  <option>Private Concierge</option>
                  <option>Submit a Residence</option>
                  <option>Group / Retreat Booking</option>
                  <option>Press &amp; Partnerships</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase text-muted mb-1.5">
                  Message
                </label>
                <textarea
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us about your preferred dates, destination, or residence..."
                  className="w-full px-3.5 py-2.5 text-sm border border-border rounded-lg focus:outline-none focus:border-accent"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-accent text-accent-fg text-sm font-semibold hover:bg-accent-hover transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" strokeWidth={1.8} />
                Send Inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
