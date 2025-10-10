/* eslint-disable @typescript-eslint/no-explicit-any */
//

import Input from "../../../components/Inputs/Input";
import type { iContactInfo } from "../../../types";

interface iProps {
  contactInfo?: iContactInfo;
  updateSection: (key: string, value: any) => void;
  // onNext: any;
}

export default function ContactInfoForm({ contactInfo, updateSection }: iProps) {
  return (
    <div className="px-5 pt-5">
      <h2 className="text-lg font-semibold text-gray-900">Contact Information</h2>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <Input
            label="Address"
            value={contactInfo?.location || ""}
            onChange={({ target }) => updateSection("location", target.value)}
            placeholder="Short Address"
            type="text"
          />
        </div>

        <Input
          label="Email"
          placeholder="john@example.com"
          value={contactInfo?.email || ""}
          onChange={({ target }) => updateSection("email", target.value)}
          type="email"
        />
        <Input
          label="Phone Number"
          placeholder="00987654321"
          type="text"
          value={contactInfo?.phone || ""}
          onChange={({ target }) => updateSection("phone", target.value)}
        />
        <Input
          label="Linkedin"
          placeholder="https://linkedin.com/in/username"
          type="text"
          value={contactInfo?.linkedin || ""}
          onChange={({ target }) => updateSection("linkedin", target.value)}
        />
        <Input
          label="GitHub"
          placeholder="https://github.com/username"
          type="text"
          value={contactInfo?.github || ""}
          onChange={({ target }) => updateSection("github", target.value)}
        />
        <div className="md:col-span-2">
          <Input
            label="Portfolio or Website"
            placeholder="https://your-website.com"
            type="text"
            value={contactInfo?.website || ""}
            onChange={({ target }) => updateSection("website", target.value)}
          />
        </div>
      </div>
    </div>
  );
}
