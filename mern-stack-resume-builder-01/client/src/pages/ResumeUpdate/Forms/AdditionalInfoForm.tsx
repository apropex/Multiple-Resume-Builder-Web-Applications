//

import { PlusIcon, Trash2Icon } from "lucide-react";
import Input from "../../../components/Inputs/Input";
import RatingInput from "../../../components/ResumeSections/RatingInput";
import type { iLanguages } from "../../../types";
import type { tResume } from "../EditResume";

interface iProps {
  languageInfo?: iLanguages[];
  interestInfo?: string[];
  updateArrayItem: (
    section: keyof tResume,
    index: number,
    key: string | null,
    value: string
  ) => void;
  addArrayItem: (section: keyof tResume, newItem: iLanguages | string) => void;
  removeArrayItem: (section: keyof tResume, index: number) => void;
}

export default function AdditionalInfoForm({
  languageInfo,
  interestInfo,
  updateArrayItem,
  addArrayItem,
  removeArrayItem,
}: iProps) {
  //
  return (
    <div className="px-5 pt-5">
      <h2 className="form-title">Additional Info</h2>

      {/* LANGUAGE SECTION */}
      <div className="mt-4">
        <h3 className="text-sm font-semibold text-gray-700">Languages</h3>
        <div className="flex flex-col gap-4">
          {languageInfo?.map((lang, index) => (
            <div
              key={index}
              className="border border-gray-200/80 p-4 rounded-lg relative"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
                <Input
                  label="Language"
                  placeholder="e.g. English"
                  type="text"
                  value={lang.name || ""}
                  onChange={({ target }) =>
                    updateArrayItem("languages", index, "name", target.value)
                  }
                />

                <div className="flex flex-col">
                  <label className="text-[13px] text-slate-800">
                    Proficiency ({Number(lang.progress) / 20 || 0} / 5)
                  </label>
                  <div className="mt-5">
                    <RatingInput
                      value={Number(lang.progress) || 0}
                      total={5}
                      onChange={(newValue) =>
                        updateArrayItem("languages", index, "progress", newValue)
                      }
                    />
                  </div>
                </div>
              </div>

              {languageInfo?.length > 1 && (
                <button
                  type="button"
                  className="absolute top-3 right-3 text-sm text-red-600 border hover:border-red-500 border-white rounded-full p-0.5 transition-all duration-200"
                  onClick={() => removeArrayItem("languages", index)}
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
              addArrayItem("languages", {
                name: "",
                progress: 0,
              })
            }
          >
            <PlusIcon size={16} /> Add Language
          </button>
        </div>
      </div>

      {/* INTERESTS SECTION */}
      <div className="mb-4 mt-6">
        <h3 className="text-sm font-semibold text-gray-700">Interests</h3>
        <div className="flex flex-col gap-4">
          {interestInfo?.map((interest, index) => (
            <div key={index} className="rounded-lg relative pt-2">
              <Input
                placeholder="e.g. Reading"
                type="text"
                value={interest || ""}
                onChange={({ target }) =>
                  updateArrayItem("interests", index, null, target.value)
                }
              />

              {interestInfo?.length > 1 && (
                <button
                  type="button"
                  className="absolute top-3 right-3 text-sm text-red-600 border hover:border-red-500 border-white rounded-full p-0.5 transition-all duration-200"
                  onClick={() => removeArrayItem("interests", index)}
                >
                  <Trash2Icon size={16} />
                </button>
              )}
            </div>
          ))}

          <button
            type="button"
            className="self-end flex items-center gap-2 px-4 py-2 rounded bg-purple-100 text-purple-800 text-sm font-medium hover:bg-purple-200 "
            onClick={() => addArrayItem("interests", "")}
          >
            <PlusIcon size={16} /> Add Interest
          </button>
        </div>
      </div>
    </div>
  );
}
