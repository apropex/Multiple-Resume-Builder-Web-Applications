//

import { PlusIcon, Trash2Icon } from "lucide-react";
import Input from "../../../components/Inputs/Input";
import type { iProjects } from "../../../types";

interface iProps {
  projectsInfo?: iProjects[];
  updateArrayItem: (index: number, key: string, value: string) => void;
  addArrayItem: (newItem: iProjects) => void;
  removeArrayItem: (index: number) => void;
}

export default function ProjectsInfoForm({
  projectsInfo,
  updateArrayItem,
  addArrayItem,
  removeArrayItem,
}: iProps) {
  //
  return (
    <div className="px-5 pt-5">
      <h2 className="form-title">Projects</h2>

      <div className="mt-4 flex flex-col gap-4 mb-3">
        {projectsInfo?.map((project, index) => (
          <div key={index} className="border border-gray-200/80 p-4 rounded-lg relative">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="col-span-2">
                <Input
                  label="Project Title"
                  placeholder="Celca E-Commerce Web-App"
                  type="text"
                  value={project.title || ""}
                  onChange={({ target }) => updateArrayItem(index, "title", target.value)}
                />
              </div>
              <div className="col-span-2">
                <label className="text-[13px] text-slate-800">Summary</label>
                <textarea
                  placeholder="Short description about the project"
                  className="form-input"
                  rows={3}
                  value={project.description || ""}
                  onChange={({ target }) =>
                    updateArrayItem(index, "description", target.value)
                  }
                />
              </div>

              <Input
                label="GigHub Link"
                placeholder="https://github.com/usrename/project"
                type="url"
                value={project.github || ""}
                onChange={({ target }) => updateArrayItem(index, "github", target.value)}
              />

              <Input
                label="Live Demo Link"
                placeholder="https://your-project.live"
                type="url"
                value={project.liveDemo || ""}
                onChange={({ target }) =>
                  updateArrayItem(index, "liveDemo", target.value)
                }
              />
            </div>

            {projectsInfo?.length > 1 && (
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
              title: "",
              description: "",
              github: "",
              liveDemo: "",
            })
          }
        >
          <PlusIcon size={16} /> Add Project
        </button>
      </div>
    </div>
  );
}
