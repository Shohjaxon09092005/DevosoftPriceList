import { motion } from "framer-motion";
import { Cpu } from "lucide-react";
import coverBg from "@/assets/cover-bg.jpg";
import logo from '@/assets/favicon.png';
const CoverPage = () => (
  <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden">
    <div
      className="absolute inset-0 bg-cover bg-center opacity-30"
      style={{ backgroundImage: `url(${coverBg})` }}
    />
    <div className="absolute inset-0 bg-gradient-cover" />

    {/* Decorative grid lines */}
    <div className="absolute inset-0 opacity-[0.04]" style={{
      backgroundImage: `linear-gradient(hsl(205 85% 55%) 1px, transparent 1px), linear-gradient(90deg, hsl(205 85% 55%) 1px, transparent 1px)`,
      backgroundSize: '60px 60px'
    }} />

    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
      className="relative z-10 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-6 flex items-center justify-center gap-3"
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 glow-box">
          <img src={logo} alt="Devosoft Logo" className="h-12 w-12" />
        </div>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mb-2 font-heading text-6xl font-black tracking-tight text-foreground md:text-7xl"
      >
        DEVOSOFT <span className="text-gradient">  IT COMPANY</span>
      </motion.h1>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mx-auto mb-6 h-1 w-24 rounded-full bg-gradient-primary"
      />

      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mb-3 font-heading text-xl font-semibold text-foreground/80 md:text-2xl"
      >
        Services & Price List
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="text-base text-muted-foreground"
      >
        Smart IT & Business Automation Solutions
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1 }}
        className="mt-12 flex items-center justify-center gap-2 text-xs text-muted-foreground"
      >
        <span className="h-px w-8 bg-primary/30" />
        devosoft.uz
        <span className="h-px w-8 bg-primary/30" />
      </motion.div>
    </motion.div>
  </div>
);

export default CoverPage;
