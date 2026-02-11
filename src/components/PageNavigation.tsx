import { ChevronLeft, ChevronRight } from "lucide-react";

interface PageNavigationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const pageLabels = ["Cover", "Websites", "CRM", "Odoo ERP", "Mobile", "Contact"];

const PageNavigation = ({ currentPage, totalPages, onPageChange }: PageNavigationProps) => (
  <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card/80 backdrop-blur-xl">
    <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 0}
        className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-heading font-semibold text-muted-foreground transition-colors hover:text-foreground disabled:opacity-30"
      >
        <ChevronLeft className="h-4 w-4" /> Previous
      </button>

      <div className="flex items-center gap-1.5">
        {pageLabels.map((label, i) => (
          <button
            key={i}
            onClick={() => onPageChange(i)}
            className={`rounded-full px-3 py-1.5 text-xs font-heading font-semibold transition-all ${
              i === currentPage
                ? "bg-gradient-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages - 1}
        className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-heading font-semibold text-muted-foreground transition-colors hover:text-foreground disabled:opacity-30"
      >
        Next <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  </div>
);

export default PageNavigation;
