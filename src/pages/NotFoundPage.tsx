import React from 'react';
import { Home } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[65vh] flex items-center justify-center px-5 py-16">
      <div className="max-w-md bg-[#FAF9F5] p-8 rounded-lg border border-[#E5E7E2] space-y-4">
        <span className="text-sm font-mono font-medium text-[#737A75]">404</span>
        <h1 className="text-xl font-sans font-bold text-[#303632]">Page Not Found</h1>
        <p className="text-[16px] font-sans text-[#737A75] leading-relaxed">
          The requested page or route does not exist. Return to the developer portfolio overview.
        </p>
        <div className="pt-2">
          <Button variant="secondary" to="/" icon={<Home className="w-4 h-4" />}>
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
};
