import React from 'react';
import { SectionContainer } from '../components/layout/SectionContainer';
import { SectionHeading } from '../components/common/SectionHeading';
import { educationData } from '../data/education';

export const Education: React.FC = () => {
  return (
    <SectionContainer id="education">
      <SectionHeading title="Education" />

      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="text-[18px] sm:text-[19px] font-sans font-bold text-[#303632]">
            {educationData.degree} in {educationData.field}
          </h3>
          <span className="text-[14px] font-sans text-[#737A75]">
            {educationData.currentYear}
          </span>
        </div>

        <p className="mt-1 text-[15px] font-sans text-[#263B32]">
          {educationData.institution} · {educationData.location}
        </p>

        <p className="mt-3 editorial-prose max-w-[700px]">
          {educationData.institutionalEnvironment} Laboratory training reinforces object-oriented principles, entity-relationship modeling, relational query formulation, and defensive code design.
        </p>

        <div className="mt-6 pt-5 border-t border-[#E5E7E2]">
          <h4 className="text-[15px] font-sans font-bold text-[#737A75]">
            Relevant coursework
          </h4>
          <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-1.5 font-sans text-[16px] sm:text-[17px] text-[#303632]">
            {educationData.courseworkHighlights.map((course) => (
              <li key={course} className="flex items-baseline gap-2.5">
                <span className="font-sans text-[#737A75] select-none shrink-0" aria-hidden="true">
                  —
                </span>
                <span>{course}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SectionContainer>
  );
};
