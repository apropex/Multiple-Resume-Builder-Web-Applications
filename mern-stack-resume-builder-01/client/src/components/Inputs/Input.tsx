//

import { Eye, EyeClosed } from "lucide-react";
import * as React from "react";
import { cn } from "../../lib/cn";

interface iProps extends React.ComponentProps<"input"> {
  label: string;
}

export default function Input({ label, className, type, ...props }: iProps) {
  const [showPass, setShowPass] = React.useState<boolean>(false);

  const isPass = type === "password";

  const toggleShowPassword = () => {
    setShowPass(!showPass);
  };

  return (
    <div className="">
      <label className="text-[13px] text-slate-800">{label}</label>
      <div className="input-box">
        <input
          type={isPass ? (showPass ? "text" : "password") : type}
          data-slot="input"
          className={cn("w-full bg-transparent outline-none", className)}
          {...props}
        />

        {isPass && (
          <>
            {showPass ? (
              <Eye
                size={22}
                className="text-primary cursor-pointer"
                onClick={toggleShowPassword}
              />
            ) : (
              <EyeClosed
                size={22}
                className="text-slate-400 cursor-pointer"
                onClick={toggleShowPassword}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}
