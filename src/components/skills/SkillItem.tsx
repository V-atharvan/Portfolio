import React from 'react';
import type { SkillItem as SkillItemType } from '../../data/skills';

interface SkillItemProps {
  skill: SkillItemType;
}

export const SkillItem: React.FC<SkillItemProps> = ({ skill }) => {
  return (
    <li className="text-[16px] sm:text-[17px] font-sans leading-relaxed text-[#303632]">
      <span className="font-medium text-[#303632]">{skill.name}</span>
      {skill.description && (
        <span className="text-[#737A75]"> — {skill.description}</span>
      )}
    </li>
  );
};
