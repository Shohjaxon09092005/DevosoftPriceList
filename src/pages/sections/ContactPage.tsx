import { motion } from "framer-motion";
import {
  Shield,
  FileText,
  Target,
  DollarSign,
  Mail,
  Phone,
  Globe,
  ArrowRight,
} from "lucide-react";

const reasons = [
  {
    icon: Shield,
    title: "Free Consultation",
    desc: "No-commitment initial meeting to understand your needs",
  },
  {
    icon: FileText,
    title: "Contract-Based",
    desc: "Transparent cooperation with clear deliverables",
  },
  {
    icon: Target,
    title: "Business-Oriented",
    desc: "Solutions tailored to your specific business goals",
  },
  {
    icon: DollarSign,
    title: "Affordable Pricing",
    desc: "Transparent and competitive pricing for all services",
  },
];

const ContactPage = () => (
  <div className="mx-auto min-h-screen max-w-5xl px-6 py-16 pb-24">
    <motion.div
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-10"
    >
      <div className="mb-2 flex items-center gap-2 text-xs font-heading font-semibold uppercase tracking-widest text-muted-foreground">
        <span className="h-px w-8 bg-primary/40" />
        Page 06
      </div>
      <h2 className="font-heading text-3xl font-extrabold text-foreground">
        Why Choose <span className="text-gradient">Devosoft IT Company</span>
      </h2>
    </motion.div>

    <div className="mb-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {reasons.map((r, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="rounded-xl border border-border bg-card p-5"
        >
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <r.icon className="h-5 w-5 text-primary" />
          </div>
          <h4 className="mb-1 font-heading text-sm font-bold text-foreground">
            {r.title}
          </h4>
          <p className="text-xs text-muted-foreground">{r.desc}</p>
        </motion.div>
      ))}
    </div>

    {/* Contact */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="rounded-2xl border border-primary/20 bg-gradient-card p-10 text-center glow-box"
    >
      <h3 className="mb-2 font-heading text-2xl font-extrabold text-foreground">
        Let's Automate Your Business!
      </h3>
      <p className="mb-8 text-sm text-muted-foreground">
        Get in touch for a free consultation and let's discuss how we can help.
      </p>

      <div className="mb-8 flex flex-wrap items-center justify-center gap-6">
        <a
          href="https://t.me/devosoftuz"
          className="flex items-center gap-2 text-sm text-primary hover:text-blue-glow transition-colors"
        >
          <Mail className="h-4 w-4" /> t.me/devosoftuz
        </a>
        <span className="flex items-center gap-2 text-sm text-primary">
          <Phone className="h-4 w-4" /> +998 93 327 91 37
        </span>
        <a
          href="https://devosoft.uz/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm text-primary hover:text-blue-glow transition-colors"
        >
          <Globe className="h-4 w-4" /> devosoft.uz
        </a>
      </div>
      <a href="https://t.me/devosoftuz" target="_blank" rel="noopener noreferrer">
        <button className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-8 py-3 font-heading text-sm font-bold text-primary-foreground transition-transform hover:scale-105">
          Contact Us <ArrowRight className="h-4 w-4" />
        </button>
      </a>
    </motion.div>
  </div>
);

export default ContactPage;
