import React from 'react';
import type { SkillCategoryGroup } from '../../data/skills';
import { SkillItem } from './SkillItem';

interface SkillCategoryProps {
  category: SkillCategoryGroup;
}

export const SkillCategory: React.FC<SkillCategoryProps> = ({ category }) => {
  return (
    <div className="py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start">
      <div className="md:col-span-4 space-y-1">
        <h3 className="font-sans font-bold text-[17px] sm:text-[18px] text-[#303632]">
          {category.title}
        </h3>
        <p className="text-[15px] font-sans text-[#737A75] leading-relaxed">
          {category.description}
        </p>
      </div>

      <ul className="md:col-span-8 space-y-2.5">
        {category.skills.map((skill) => (
          <SkillItem key={skill.name} skill={skill} />
        ))}
      </ul>
    </div>
  );
};
