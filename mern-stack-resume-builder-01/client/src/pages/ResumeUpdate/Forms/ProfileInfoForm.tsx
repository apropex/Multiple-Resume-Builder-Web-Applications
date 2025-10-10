/* eslint-disable @typescript-eslint/no-explicit-any */
//

import Input from "../../../components/Inputs/Input";
import { ProfilePicSelector } from "../../../components/Inputs/ProfilePicSelector";
import type { iProfileInfo } from "../../../types";

interface iProps {
  profileDate?: iProfileInfo;
  updateSection: (key: string, value: any) => void;
  onNext: any;
}

export default function ProfileInfoForm({ profileDate, updateSection }: iProps) {
  return (
    <div className="px-5 pt-5">
      <h2 className="text-lg font-semibold text-gray-900">Personal Information</h2>

      <div className="mt-4">
        <ProfilePicSelector
          image={profileDate?.profileImg || profileDate?.profilePreviewUrl}
          setImage={(value) => updateSection("profileInfo", value)}
          preview={profileDate?.profilePreviewUrl}
          setPreview={(value) => updateSection("profileInfo", value)}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Full Name"
            value={profileDate?.fullName || ""}
            onChange={({ target }) => updateSection("fullName", target.value)}
            placeholder="John Doe"
            type="text"
          />

          <Input
            label="Designation"
            value={profileDate?.designation || ""}
            onChange={({ target }) => updateSection("designation", target.value)}
            placeholder="Software Engineer"
            type="text"
          />

          <div className="col-span-2 mt-3">
            <label className="text-[13px] text-slate-800">Summary</label>
            <textarea
              placeholder="Short Introduction"
              className="form-input"
              rows={4}
              value={profileDate?.summary || ""}
              onChange={({ target }) => updateSection("summary", target.value)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
