import React from 'react';
import { SectionContainer } from '../components/layout/SectionContainer';
import { SectionHeading } from '../components/common/SectionHeading';
import { experienceData } from '../data/experience';

export const Experience: React.FC = () => {
  return (
    <SectionContainer id="experience">
      <SectionHeading
        title="Experience & Leadership"
        subtitle="Technical leadership, hackathon sprints, campus design direction, and independent software development."
      />

      <div className="divide-y divide-[#E5E7E2] border-t border-[#E5E7E2]">
        {experienceData.map((item) => (
          <article key={item.id} className="py-7 sm:py-8">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-[18px] sm:text-[19px] font-sans font-bold text-[#303632]">
                {item.role}
              </h3>
              {item.period && (
                <span className="text-[14px] font-sans text-[#737A75]">
                  {item.period}
                </span>
              )}
            </div>

            <p className="mt-0.5 text-[15px] font-sans text-[#263B32]">
              {item.organization}
            </p>

            <p className="mt-3 editorial-prose max-w-[700px]">
              {item.description}
            </p>

            {item.keyContributions.length > 0 && (
              <ul className="mt-3 space-y-1.5 editorial-prose text-[17px] sm:text-[18px] max-w-[700px]">
                {item.keyContributions.map((contrib, idx) => (
                  <li key={idx} className="flex items-baseline gap-2.5">
                    <span className="font-sans text-[#737A75] select-none shrink-0" aria-hidden="true">
                      —
                    </span>
                    <span>{contrib}</span>
                  </li>
                ))}
              </ul>
            )}

            {item.verifiedOutcome && (
              <p className="mt-3 text-[15px] font-sans text-[#263B32] max-w-[700px]">
                Outcome: {item.verifiedOutcome}
              </p>
            )}

            {item.technologies && item.technologies.length > 0 && (
              <p className="mt-2 text-[14px] font-sans text-[#737A75] max-w-[700px]">
                {item.technologies.join(' · ')}
              </p>
            )}
          </article>
        ))}
      </div>
    </SectionContainer>
  );
};
