import React from 'react';
import { SectionContainer } from '../components/layout/SectionContainer';
import { SectionHeading } from '../components/common/SectionHeading';
import { achievementsData } from '../data/achievements';

export const Achievements: React.FC = () => {
  return (
    <SectionContainer id="achievements">
      <SectionHeading title="Achievements" />

      <div className="divide-y divide-[#E5E7E2] border-t border-[#E5E7E2]">
        {achievementsData.map((item) => (
          <article key={item.id} className="py-6 sm:py-7">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-[18px] sm:text-[19px] font-sans font-bold text-[#303632]">
                {item.title}
              </h3>
              {item.year && (
                <span className="text-[14px] font-sans text-[#737A75]">
                  {item.year}
                </span>
              )}
            </div>

            <p className="mt-0.5 text-[15px] font-sans text-[#737A75]">
              <span className="text-[#263B32]">{item.organization}</span> · {item.category}
            </p>

            <p className="mt-2.5 editorial-prose max-w-[700px]">
              {item.description}
            </p>
          </article>
        ))}
      </div>
    </SectionContainer>
  );
};
