//

import { Trash2Icon, Upload, User } from "lucide-react";
import * as React from "react";

interface iProps {
  image: File | null;
  setImage: React.Dispatch<React.SetStateAction<File | null>>;
  preview?: string | null;
  setPreview?: React.Dispatch<React.SetStateAction<string | null>>;
}

export function ProfilePicSelector({
  image,
  setImage,
  preview,
  setPreview,
}: iProps) {
  const [previewUrl, setPreviewUrl] = React.useState<string>("");
  const inputRef = React.useRef<HTMLInputElement | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e?.target?.files?.[0];

    if (file) {
      setImage(file);

      const preview = URL.createObjectURL(file);
      if (setPreview) setPreview(preview);
      setPreviewUrl(preview);
    }
  };

  const handleRemoveImage = () => {
    setImage(null);
    setPreviewUrl("");
    if (setPreview) setPreview(null);
  };

  const onChooseFile = () => {
    inputRef?.current?.click();
  };

  return (
    <div className="flex justify-center mb-6">
      <input
        type="file"
        accept="image/*"
        ref={inputRef}
        onChange={handleImageChange}
        className="hidden"
      />

      {!image ? (
        <div className="size-20 flex items-center justify-center bg-purple-50 rounded-full relative cursor-pointer">
          <User size={64} className="text-purple-500" />
          <button
            type="button"
            onClick={onChooseFile}
            className="size-8 flex items-center justify-center bg-linear-to-r from-purple-500/85 to-purple-700 text-white rounded-full absolute -bottom-1 -right-1 cursor-pointer"
          >
            <Upload />
          </button>
        </div>
      ) : (
        <div className="relative">
          <img
            src={preview || previewUrl}
            alt="profile photo"
            className="size-20 rounded-full object-cover"
          />
          <button
            type="button"
            className="size-8 flex items-center justify-center bg-red-500 text-white rounded-full absolute -bottom-1 -right-1 cursor-pointer "
            onClick={handleRemoveImage}
          >
            <Trash2Icon />
          </button>
        </div>
      )}
    </div>
  );
}
