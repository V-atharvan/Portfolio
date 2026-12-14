import React from 'react';
import { SectionContainer } from '../components/layout/SectionContainer';
import { SectionHeading } from '../components/common/SectionHeading';
import { personalConfig } from '../config/personal';

export const About: React.FC = () => {
  return (
    <SectionContainer id="about">
      <SectionHeading title="About" />

      <div className="max-w-[700px] space-y-5 editorial-prose">
        {personalConfig.aboutParagraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      {/* Technical Interests */}
      <div id="interests" className="mt-10 pt-8 border-t border-[#E5E7E2] scroll-mt-6">
        <h3 className="text-[18px] sm:text-[19px] font-sans font-bold text-[#303632]">
          Technical interests
        </h3>
        <p className="mt-1.5 text-[15px] sm:text-[16px] font-sans text-[#737A75]">
          Core engineering areas I study, write code in, and apply across projects.
        </p>

        <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-2 text-[16px] sm:text-[17px] font-sans text-[#303632]">
          {personalConfig.primaryTechnicalInterests.map((interest) => (
            <li key={interest} className="flex items-baseline gap-2">
              <span className="text-[#737A75] select-none" aria-hidden="true">
                —
              </span>
              <span>{interest}</span>
            </li>
          ))}
        </ul>
      </div>
    </SectionContainer>
  );
};
