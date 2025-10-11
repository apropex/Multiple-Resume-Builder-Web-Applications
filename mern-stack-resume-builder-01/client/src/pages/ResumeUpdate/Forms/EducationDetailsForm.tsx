//

import { PlusIcon, Trash2Icon } from "lucide-react";
import Input from "../../../components/Inputs/Input";
import type { iEducation } from "../../../types";

interface iProps {
  educationInfo?: iEducation[];
  updateArrayItem: (index: number, key: string, value: string) => void;
  addArrayItem: (newItem: iEducation) => void;
  removeArrayItem: (index: number) => void;
}

export default function EducationDetailsForm({
  educationInfo,
  updateArrayItem,
  addArrayItem,
  removeArrayItem,
}: iProps) {
  //
  return (
    <div className="px-5 pt-5">
      <h2 className="form-title">Educational Qualification</h2>

      <div className="mt-4 flex flex-col gap-4 mb-3">
        {educationInfo?.map((education, index) => (
          <div
            key={index}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 border border-gray-200/80 p-4 rounded-lg relative"
          >
            <Input
              label="Degree"
              placeholder="B.Tech in computer Science"
              type="text"
              value={education.degree || ""}
              onChange={({ target }) => updateArrayItem(index, "degree", target.value)}
            />

            <Input
              label="Institution"
              placeholder="PXGA University"
              type="text"
              value={education.institution || ""}
              onChange={({ target }) =>
                updateArrayItem(index, "institution", target.value)
              }
            />

            <Input
              label="Start Date"
              type="month"
              value={education.startDate || ""}
              onChange={({ target }) => updateArrayItem(index, "startDate", target.value)}
            />

            <Input
              label="End Date"
              type="month"
              value={education.endDate || ""}
              onChange={({ target }) => updateArrayItem(index, "endDate", target.value)}
            />

            {educationInfo?.length > 1 && (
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
              degree: "",
              institution: "",
              startDate: "",
              endDate: "",
            })
          }
        >
          <PlusIcon size={16} /> Add Education
        </button>
      </div>
    </div>
  );
}
