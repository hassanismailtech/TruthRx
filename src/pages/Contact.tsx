import { ShieldCheck, Mail, MapPin, Send, Users, Handshake, HelpCircle } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const contactReasons = [
  { icon: Handshake, title: "Partnerships", desc: "Collaborate with us on health verification initiatives, data sharing, or API integrations." },
  { icon: Users, title: "Collaborations", desc: "Academic research partnerships, public health campaigns, and NGO collaborations." },
  { icon: HelpCircle, title: "Queries & Clarifications", desc: "Questions about verification results, methodology, or how Health Oracle works." },
];

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", subject: "", reason: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Message Sent", description: "Thank you! We'll get back to you within 48 hours." });
    setForm({ name: "", email: "", subject: "", reason: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-background">
      <nav className="fixed top-0 inset-x-0 z-50 border-b border-border bg-background">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-4 h-12">
          <Link to="/" className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-primary" />
            <span className="font-display font-bold text-foreground text-lg">Health Oracle</span>
          </Link>
          <div className="flex items-center gap-5 text-sm font-body text-muted-foreground">
            <Link to="/sources" className="hover:text-foreground transition-colors">Sources</Link>
            <Link to="/alerts" className="hover:text-foreground transition-colors">Alerts</Link>
            <Link to="/about" className="hover:text-foreground transition-colors">About</Link>
            <Link to="/contact" className="text-foreground font-semibold">Contact</Link>
          </div>
        </div>
      </nav>

      <div className="pt-20 pb-16 max-w-4xl mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="text-center mb-10">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-3">Get In Touch</h1>
            <p className="text-muted-foreground font-body max-w-xl mx-auto">
              Interested in partnerships, collaborations, or have questions? We'd love to hear from you.
            </p>
          </div>

          {/* Reasons */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
            {contactReasons.map((r) => (
              <div key={r.title} className="border border-border bg-card p-5 text-center">
                <r.icon className="w-6 h-6 text-primary mx-auto mb-3" />
                <h3 className="font-display font-semibold text-foreground mb-1">{r.title}</h3>
                <p className="text-xs text-muted-foreground font-body leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="border-2 border-foreground p-6 md:p-8">
            <h2 className="font-display text-2xl font-bold text-foreground mb-6">Send a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-body font-semibold text-foreground mb-1 block">Full Name *</label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full border border-border bg-card px-3 py-2.5 text-sm font-body text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="text-xs font-body font-semibold text-foreground mb-1 block">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full border border-border bg-card px-3 py-2.5 text-sm font-body text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-body font-semibold text-foreground mb-1 block">Subject *</label>
                  <input
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full border border-border bg-card px-3 py-2.5 text-sm font-body text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary"
                    placeholder="What's this about?"
                  />
                </div>
                <div>
                  <label className="text-xs font-body font-semibold text-foreground mb-1 block">Reason *</label>
                  <select
                    required
                    value={form.reason}
                    onChange={(e) => setForm({ ...form, reason: e.target.value })}
                    className="w-full border border-border bg-card px-3 py-2.5 text-sm font-body text-foreground focus:outline-none focus:border-primary"
                  >
                    <option value="">Select a reason</option>
                    <option value="partnership">Partnership</option>
                    <option value="collaboration">Collaboration</option>
                    <option value="query">Query / Clarification</option>
                    <option value="media">Media Inquiry</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-body font-semibold text-foreground mb-1 block">Message *</label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full border border-border bg-card px-3 py-2.5 text-sm font-body text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary resize-none"
                  placeholder="Tell us more about your inquiry..."
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-body font-semibold text-sm hover:opacity-90 transition-opacity"
              >
                <Send className="w-4 h-4" />
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="mt-8 flex flex-wrap gap-6 justify-center text-sm font-body text-muted-foreground">
            <span className="flex items-center gap-1.5"><Mail className="w-4 h-4" /> contact@healthoracle.ai</span>
            <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> Lagos, Nigeria</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
