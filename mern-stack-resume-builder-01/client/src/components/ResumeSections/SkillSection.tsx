//

import type { iSkills } from "../../types";
import joinString from "../../utils/joinString";
import Progress from "../ResumeTemplates/Progress";

interface iColors {
  accentColor?: string;
  bgColor?: string;
}

interface iSkillSection extends iColors {
  skills?: iSkills[];
}

interface iSkillInfo extends iColors {
  skill: string;
  progress: number;
}

const SkillInfo = ({ skill, progress, accentColor, bgColor }: iSkillInfo) => {
  return (
    <div className="flex items-center justify-between">
      <p className="text-[12px] font-semibold text-gray-900">{skill}</p>
      {progress > 0 && (
        <Progress progress={(progress / 100) * 5} color={accentColor} bgColor={bgColor} />
      )}
    </div>
  );
};

export default function SkillSection({ skills, accentColor, bgColor }: iSkillSection) {
  return (
    <div className="grid grid-cols-2 gap-x-5 gap-y-1 mb-5">
      {skills?.map((skill, index) => (
        <SkillInfo
          key={joinString("skill_", index)}
          skill={skill.name}
          progress={Number(skill.progress)}
          accentColor={accentColor}
          bgColor={bgColor}
        />
      ))}
    </div>
  );
}
