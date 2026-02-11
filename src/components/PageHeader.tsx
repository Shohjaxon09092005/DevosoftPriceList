import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface PageHeaderProps {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  pageNumber: string;
}

const PageHeader = ({ icon: Icon, title, subtitle, pageNumber }: PageHeaderProps) => (
  <motion.div
    initial={{ opacity: 0, y: -16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    className="mb-10"
  >
    <div className="mb-2 flex items-center gap-2 text-xs font-heading font-semibold uppercase tracking-widest text-muted-foreground">
      <span className="h-px w-8 bg-primary/40" />
      Page {pageNumber}
    </div>
    <div className="flex items-center gap-4">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
        <Icon className="h-6 w-6 text-primary" />
      </div>
      <div>
        <h2 className="font-heading text-3xl font-extrabold text-foreground">{title}</h2>
        <p className="text-sm text-muted-foreground">{subtitle}</p>
      </div>
    </div>
  </motion.div>
);

export default PageHeader;
