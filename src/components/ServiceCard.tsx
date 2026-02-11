import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface Feature {
  text: string;
}

interface ServiceCardProps {
  title: string;
  price: string;
  timeline?: string;
  features: Feature[];
  icon: LucideIcon;
  highlighted?: boolean;
  delay?: number;
}

const ServiceCard = ({ title, price, timeline, features, icon: Icon, highlighted = false, delay = 0 }: ServiceCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className={`relative rounded-xl border p-6 transition-all duration-300 hover:scale-[1.02] ${
        highlighted
          ? "border-primary/40 bg-gradient-card glow-box"
          : "border-border bg-card"
      }`}
    >
      {highlighted && (
        <div className="absolute -top-3 left-6 rounded-full bg-gradient-primary px-4 py-1 text-xs font-heading font-bold text-primary-foreground">
          RECOMMENDED
        </div>
      )}
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
          <Icon className="h-5 w-5 text-primary" />
        </div>
        <h3 className="font-heading text-lg font-bold text-foreground">{title}</h3>
      </div>
      <div className="mb-1 font-heading text-2xl font-extrabold text-gradient">{price}</div>
      {timeline && (
        <p className="mb-4 text-sm text-muted-foreground">⏱ {timeline}</p>
      )}
      <ul className="space-y-2">
        {features.map((f, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            {f.text}
          </li>
        ))}
      </ul>
    </motion.div>
  );
};

export default ServiceCard;
