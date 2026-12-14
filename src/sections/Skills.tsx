import React, { useState } from 'react';
import { SectionContainer } from '../components/layout/SectionContainer';
import { SectionHeading } from '../components/common/SectionHeading';
import { skillCategories } from '../data/skills';
import { SkillCategory } from '../components/skills/SkillCategory';

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredCategories =
    activeCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeCategory);

  return (
    <SectionContainer id="skills">
      <SectionHeading
        title="Skills"
        subtitle="Technologies applied across coursework, backend systems, and research software—grouped by layer."
      />

      {/* Minimal inline category filter */}
      <div
        className="flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-1 mb-8 text-[15px] sm:text-[16px] font-sans"
        role="tablist"
        aria-label="Filter skills by category"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeCategory === 'all'}
          onClick={() => setActiveCategory('all')}
          className={`py-2 px-1 min-h-[40px] inline-flex items-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#263B32] rounded-sm ${
            activeCategory === 'all'
              ? 'text-[#263B32] font-semibold underline underline-offset-4 decoration-[#263B32]'
              : 'text-[#737A75] hover:text-[#263B32]'
          }`}
        >
          All
        </button>
        {skillCategories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={activeCategory === cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`py-2 px-1 min-h-[40px] inline-flex items-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#263B32] rounded-sm ${
              activeCategory === cat.id
                ? 'text-[#263B32] font-semibold underline underline-offset-4 decoration-[#263B32]'
                : 'text-[#737A75] hover:text-[#263B32]'
            }`}
          >
            {cat.title}
          </button>
        ))}
      </div>

      {/* Grouped editorial text lists */}
      <div className="divide-y divide-[#E5E7E2] border-t border-[#E5E7E2]">
        {filteredCategories.map((category) => (
          <SkillCategory key={category.id} category={category} />
        ))}
      </div>
    </SectionContainer>
  );
};
