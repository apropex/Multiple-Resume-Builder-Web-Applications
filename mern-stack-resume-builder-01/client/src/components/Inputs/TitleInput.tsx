//

import { Check, PencilIcon } from "lucide-react";
import { useState } from "react";

interface iProps {
  title: string;
  setTitle: (title: string) => void;
}

export default function TitleInput({ title, setTitle }: iProps) {
  const [showInput, setShowInput] = useState<boolean>(false);

  //
  return (
    <div className="flex items-center gap-3">
      {showInput ? (
        <>
          <input
            type="text"
            placeholder="Resume title"
            className="text-sm md:text-[17px] bg-transparent outline-none text-black font-semibold border-b border-gray-300 pb-1"
            value={title}
            onChange={({ target }) => setTitle(target.value)}
          />

          <button className="cursor-pointer">
            <Check
              className="text-[16px] text-purple-600"
              onClick={() => setShowInput((prev) => !prev)}
            />
          </button>
        </>
      ) : (
        <>
          <h2 className="text-sm md:text-[17px] font-semibold">{title}</h2>
          <button className="cursor-pointer">
            <PencilIcon
              size={20}
              className="text-purple-600"
              onClick={() => setShowInput((prev) => !prev)}
            />
          </button>
        </>
      )}
    </div>
  );
}
