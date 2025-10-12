//

import { useEffect, useState } from "react";
import { getLightColorFromImage } from "../../utils/getLightColorFromImage";

//

interface iProps {
  imgUrl?: string;
  title: string;
  lastUpdated: string;
  onSelect: () => void;
}

export default function ResumeSummaryCard({
  imgUrl,
  title,
  lastUpdated,
  onSelect,
}: iProps) {
  const [bgColor, setBgColor] = useState("#ffffff");

  useEffect(() => {
    if (imgUrl) {
      getLightColorFromImage(imgUrl)
        .then((color: string) => setBgColor(color))
        .catch(() => setBgColor("#ffffff"));
    }
  }, [imgUrl]);

  return (
    <div
      className="h-[300px] flex flex-col items-center justify-between bg-white rounded-lg border border-gray-200 hover:border-purple-300 overflow-hidden cursor-pointer"
      style={{ backgroundColor: bgColor }}
      onClick={onSelect}
    >
      <div className="p-4">
        {imgUrl ? (
          <img src={imgUrl} alt="" className="w-[100%] h-[200px] rounded" />
        ) : (
          <div></div>
        )}
      </div>

      <div className="w-full bg-white px-4 py-3">
        <h5 className="text-sm font-medium truncate ">{title}</h5>
        <p className="text-xs font-medium text-gray-600 mt-0.5">Updated: {lastUpdated}</p>
      </div>
    </div>
  );
}
