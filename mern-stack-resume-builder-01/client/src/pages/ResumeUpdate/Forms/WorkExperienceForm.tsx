//

import { PlusIcon, Trash2Icon } from "lucide-react";
import Input from "../../../components/Inputs/Input";
import type { iWorkExperience } from "../../../types";

interface iProps {
  workExperience?: iWorkExperience[];
  updateArrayItem: (index: number, key: string, value: string) => void;
  addArrayItem: (newItem: iWorkExperience) => void;
  removeArrayItem: (index: number) => void;
}

export default function WorkExperienceForm({
  workExperience,
  updateArrayItem,
  addArrayItem,
  removeArrayItem,
}: iProps) {
  //
  return (
    <div className="px-5 pt-5">
      <h2 className="form-title">Working Experiences</h2>

      <div className="mt-4 flex flex-col gap-4 mb-3">
        {workExperience?.map((experience, index) => (
          <div key={index} className="border border-gray-200/80 p-4 rounded-lg relative">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 ">
              <Input
                label="Company"
                placeholder="PXGA"
                type="text"
                value={experience.company || ""}
                onChange={({ target }) => updateArrayItem(index, "company", target.value)}
              />

              <Input
                label="Role"
                placeholder="Fullstack Developer"
                type="text"
                value={experience.role || ""}
                onChange={({ target }) => updateArrayItem(index, "role", target.value)}
              />

              <Input
                label="Start Date"
                type="month"
                value={experience.startDate || ""}
                onChange={({ target }) =>
                  updateArrayItem(index, "startDate", target.value)
                }
              />

              <Input
                label="End Date"
                type="month"
                value={experience.endDate || ""}
                onChange={({ target }) => updateArrayItem(index, "endDate", target.value)}
              />
            </div>

            <div className="mt-4">
              <label className="text-[13px] text-slate-800">Description</label>
              <textarea
                placeholder="What did you do in this role?"
                className="form-input"
                rows={3}
                value={experience?.description || ""}
                onChange={({ target }) =>
                  updateArrayItem(index, "description", target.value)
                }
              />
            </div>

            {workExperience?.length > 1 && (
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
              company: "",
              role: "",
              startDate: "",
              endDate: "",
              description: "",
            })
          }
        >
          <PlusIcon size={16} /> Add Working Experience
        </button>
      </div>
    </div>
  );
}
