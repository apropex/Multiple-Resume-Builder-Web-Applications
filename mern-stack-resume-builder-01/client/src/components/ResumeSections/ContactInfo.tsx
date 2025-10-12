//

import type { ReactElement } from "react";

interface iProps {
  icon: ReactElement;
  iconBg: string;
  value?: string;
}

export default function ContactInfo({ icon, iconBg, value }: iProps) {
  //

  if (!value) return null;

  return (
    <div className="flex items-center gap-3">
      <div
        className="size-[30px] grid place-content-center rounded-full"
        style={{ backgroundColor: iconBg }}
      >
        {icon}
      </div>

      <p className="flex-1 text-[12px] font-medium break-all">{value}</p>
    </div>
  );
}
