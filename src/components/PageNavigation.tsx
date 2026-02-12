import { ChevronLeft, ChevronRight } from "lucide-react";

interface PageNavigationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const pageLabels = [
  "Cover",
  "Websites",
  "CRM",
  "Odoo ERP",
  "Mobile",
  "Contact",
];

const PageNavigation = ({
  currentPage,
  totalPages,
  onPageChange,
}: PageNavigationProps) => (
  <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card/80 backdrop-blur-xl">
    <div className="mx-auto flex max-w-5xl items-center justify-center gap-2 px-3 py-2 sm:justify-between sm:px-6 sm:py-3">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 0}
        className="flex items-center gap-1 rounded-lg px-2 sm:px-3 py-2 text-xs sm:text-sm font-heading font-semibold text-muted-foreground transition-colors hover:text-foreground disabled:opacity-30 flex-shrink-0"
      >
        <ChevronLeft className="h-3 w-3 sm:h-4 sm:w-4" />
        <span className="hidden sm:inline">Previous</span>
      </button>

      <div className="flex items-center gap-1 sm:gap-1.5 flex-wrap justify-center">
        {pageLabels.map((label, i) => (
          <button
            key={i}
            onClick={() => onPageChange(i)}
            className={`rounded-full px-1.5 sm:px-3 py-1 sm:py-1.5 text-[10px] sm:text-xs font-heading font-semibold transition-all flex-shrink-0 ${
              i === currentPage
                ? "bg-gradient-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <span className="hidden sm:inline">{label}</span>
            <span className="sm:hidden">{i + 1}</span>
          </button>
        ))}
      </div>

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages - 1}
        className="flex items-center gap-1 rounded-lg px-2 sm:px-3 py-2 text-xs sm:text-sm font-heading font-semibold text-muted-foreground transition-colors hover:text-foreground disabled:opacity-30 flex-shrink-0"
      >
        <span className="hidden sm:inline">Next</span>
        <ChevronRight className="h-3 w-3 sm:h-4 sm:w-4" />
      </button>
    </div>
  </div>
);

export default PageNavigation;
