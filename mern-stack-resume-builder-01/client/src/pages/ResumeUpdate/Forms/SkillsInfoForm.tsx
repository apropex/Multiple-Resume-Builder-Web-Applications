//

import { PlusIcon, Trash2Icon } from "lucide-react";
import Input from "../../../components/Inputs/Input";
import RatingInput from "../../../components/ResumeSections/RatingInput";
import type { iSkills } from "../../../types";

interface iProps {
  skillsInfo?: iSkills[];
  updateArrayItem: (index: number, key: string, value: string) => void;
  addArrayItem: (newItem: iSkills) => void;
  removeArrayItem: (index: number) => void;
}

export default function SkillsInfoForm({
  skillsInfo,
  updateArrayItem,
  addArrayItem,
  removeArrayItem,
}: iProps) {
  //
  return (
    <div className="px-5 pt-5">
      <h2 className="form-title">Skills</h2>

      <div className="mt-4 flex flex-col gap-4 mb-3">
        {skillsInfo?.map((skill, index) => (
          <div key={index} className="border border-gray-200/80 p-4 rounded-lg relative">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Skill Name"
                placeholder="NextJS"
                type="text"
                value={skill.name || ""}
                onChange={({ target }) => updateArrayItem(index, "name", target.value)}
              />

              <div className="flex flex-col">
                <label className="text-[13px] text-slate-800">
                  Proficiency ({Number(skill.progress) / 20 || 0} /5)
                </label>
                <div className="mt-5">
                  <RatingInput
                    value={Number(skill.progress) || 0}
                    total={5}
                    onChange={(newValue) => updateArrayItem(index, "progress", newValue)}
                  />
                </div>
              </div>
            </div>

            {skillsInfo?.length > 1 && (
              <button
                type="button"
                className="absolute top-3 right-3 text-sm text-red-600 border hover:border-red-500 border-white rounded-full p-0.5 transition-all duration-200"
                onClick={() => removeArrayItem(index)}
              >
                <Trash2Icon size={16} />
              </button>
            )}
          </div>
        ))}

        <button
          type="button"
          className="self-end flex items-center gap-2 px-4 py-2 rounded bg-purple-100 text-purple-800 text-sm font-medium hover:bg-purple-200 "
          onClick={() =>
            addArrayItem({
              name: "",
              progress: 0,
            })
          }
        >
          <PlusIcon size={16} /> Add Skill
        </button>
      </div>
    </div>
  );
}
