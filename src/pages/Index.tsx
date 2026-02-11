import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import PageNavigation from "@/components/PageNavigation";
import CoverPage from "./sections/CoverPage";
import WebsitePage from "./sections/WebsitePage";
import CrmPage from "./sections/CrmPage";
import OdooPage from "./sections/OdooPage";
import MobilePage from "./sections/MobilePage";
import ContactPage from "./sections/ContactPage";

const pages = [CoverPage, WebsitePage, CrmPage, OdooPage, MobilePage, ContactPage];

const Index = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const CurrentSection = pages[currentPage];

  return (
    <div className="min-h-screen bg-background">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.35 }}
        >
          <CurrentSection />
        </motion.div>
      </AnimatePresence>
      <PageNavigation
        currentPage={currentPage}
        totalPages={pages.length}
        onPageChange={setCurrentPage}
      />
    </div>
  );
};

export default Index;
