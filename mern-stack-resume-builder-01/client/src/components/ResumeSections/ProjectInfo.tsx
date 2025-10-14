//

import { ExternalLinkIcon, GithubIcon } from "lucide-react";
import { cn } from "../../lib/cn";
import ActionLink from "./ActionLink";

interface iProps {
  title: string;
  description: string;
  githubLink?: string;
  liveDemo?: string;
  bgColor?: string;
  isPreview?: boolean;
}

export default function ProjectInfo({
  title,
  description,
  githubLink,
  liveDemo,
  bgColor,
  isPreview,
}: iProps) {
  return (
    <div className="mb-5">
      <h3
        className={cn("font-semibold text-gray-900", isPreview ? "text-xs" : "text-base")}
      >
        {title}
      </h3>
      <p className="text-sm text-gray-700 font-medium mt-1">{description}</p>

      <div className="flex items-center gap-3 mt-2">
        {githubLink && (
          <ActionLink icon={<GithubIcon />} link={githubLink} bgColor={bgColor} />
        )}

        {liveDemo && (
          <ActionLink icon={<ExternalLinkIcon />} link={liveDemo} bgColor={bgColor} />
        )}
      </div>
    </div>
  );
}
