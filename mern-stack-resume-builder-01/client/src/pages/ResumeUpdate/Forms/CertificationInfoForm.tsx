//

import { PlusIcon, Trash2Icon } from "lucide-react";
import Input from "../../../components/Inputs/Input";
import type { iCertifications } from "../../../types";

interface iProps {
  certificateInfo?: iCertifications[];
  updateArrayItem: (index: number, key: string, value: string) => void;
  addArrayItem: (newItem: iCertifications) => void;
  removeArrayItem: (index: number) => void;
}

export default function CertificationInfoForm({
  certificateInfo,
  updateArrayItem,
  addArrayItem,
  removeArrayItem,
}: iProps) {
  //
  return (
    <div className="px-5 pt-5">
      <h2 className="form-title">Certifications</h2>

      <div className="mt-4 flex flex-col gap-4 mb-3">
        {certificateInfo?.map((certificate, index) => (
          <div key={index} className="border border-gray-200/80 p-4 rounded-lg relative">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Certificate Title"
                placeholder="Fullstack Web Developer"
                type="text"
                value={certificate.title || ""}
                onChange={({ target }) => updateArrayItem(index, "title", target.value)}
              />

              <Input
                label="Issuer"
                placeholder="Coursera / Google / etc."
                type="text"
                value={certificate.issuer || ""}
                onChange={({ target }) => updateArrayItem(index, "issuer", target.value)}
              />

              <Input
                label="Year"
                placeholder="2025"
                type="text"
                value={certificate.year || ""}
                onChange={({ target }) => updateArrayItem(index, "year", target.value)}
              />
            </div>

            {certificateInfo?.length > 1 && (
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
              issuer: "",
              year: 2025,
            })
          }
        >
          <PlusIcon size={16} /> Add Certification
        </button>
      </div>
    </div>
  );
}
