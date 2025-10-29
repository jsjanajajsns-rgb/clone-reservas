import React from 'react';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  onClick?: () => void;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
  return (
    <nav className="flex items-center space-x-2 text-sm mb-6 animate-fadeIn">
      <button
        onClick={() => items[0]?.onClick?.()}
        className="flex items-center text-neutral-500 hover:text-blue-600 transition-colors"
        aria-label="Inicio"
      >
        <Home className="h-4 w-4" />
      </button>

      {items.map((item, index) => (
        <React.Fragment key={index}>
          <ChevronRight className="h-4 w-4 text-neutral-400" />
          {index === items.length - 1 ? (
            <span className="font-medium text-neutral-900">{item.label}</span>
          ) : (
            <button
              onClick={item.onClick}
              className="text-neutral-500 hover:text-blue-600 transition-colors"
            >
              {item.label}
            </button>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};

export default Breadcrumb;
