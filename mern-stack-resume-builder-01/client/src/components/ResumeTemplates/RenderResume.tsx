import type { tResume } from "../../pages/ResumeUpdate/EditResume";
import TemplateOne from "./TemplateOne";

interface iProps {
  templatedId?: string;
  resumeData: tResume;
  colorPalette: string[];
  containerWidth: number;
}

export default function RenderResume({
  templatedId,
  resumeData,
  colorPalette,
  containerWidth,
}: iProps) {
  //

  switch (templatedId) {
    case "01":
      return (
        <TemplateOne
          resumeData={resumeData}
          colorPalette={colorPalette}
          containerWidth={containerWidth}
        />
      );

    default:
      return (
        <TemplateOne
          resumeData={resumeData}
          colorPalette={colorPalette}
          containerWidth={containerWidth}
        />
      );
  }
}
