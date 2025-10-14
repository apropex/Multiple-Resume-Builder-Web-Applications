//

import type { ReactElement } from "react";

interface iProps {
  icon: ReactElement;
  link: string;
  bgColor?: string;
}

export default function ActionLink({ icon, link, bgColor }: iProps) {
  return (
    <div className="flex items-center gap-3">
      <div
        className="size-[25px] grid place-content-center rounded-full"
        style={{ backgroundColor: bgColor }}
      >
        {icon}
      </div>

      <p className="text-[13px] font-medium cursor-pointer break-all">{link}</p>
    </div>
  );
}
