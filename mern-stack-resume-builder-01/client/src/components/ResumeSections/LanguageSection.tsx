//

import type { iLanguages } from "../../types";
import joinString from "../../utils/joinString";
import Progress from "../ResumeTemplates/Progress";

interface iProps {
  languages?: iLanguages[];
  accentColor: string;
  bgColor: string;
}

interface iLanguageInfo {
  language: string;
  progress: string;
  accentColor: string;
  bgColor: string;
}

const LanguageInfo = ({ language, progress, accentColor, bgColor }: iLanguageInfo) => {
  const progressNum = Number(progress);
  return (
    <div className="flex items-center justify-between">
      <p className="text-[12px] font-semibold text-gray-900">{language}</p>
      {progressNum > 0 && (
        <Progress
          progress={(progressNum / 100) * 5}
          color={accentColor}
          bgColor={bgColor}
        />
      )}
    </div>
  );
};

export default function LanguageSection({ languages, accentColor, bgColor }: iProps) {
  return (
    <div className="flex flex-col gap-2">
      {languages?.map((language, index) => (
        <LanguageInfo
          key={joinString("language_", index)}
          language={language.name}
          progress={String(language.progress)}
          accentColor={accentColor}
          bgColor={bgColor}
        />
      ))}
    </div>
  );
}
