/* eslint-disable react-hooks/exhaustive-deps */
import {
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  MapPinHouse,
  PhoneIcon,
  RssIcon,
  UserIcon,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "../../lib/cn";
import type { tResume } from "../../pages/ResumeUpdate/EditResume";
import { formatYearMonth } from "../../utils/helper";
import joinString from "../../utils/joinString";
import ContactInfo from "../ResumeSections/ContactInfo";
import EducationInfo from "../ResumeSections/EducationInfo";

interface iProps {
  resumeData: tResume;
  colorPalette: string[];
  containerWidth: number;
}

const DEFAULT_THEME = ["#EBFDFF", "#A1F4FD", "#CEFAFE", "#00BBDB", "#4A5565"];

const Title = ({ text, color }: { text: string; color: string }) => {
  return (
    <div className="relative w-fit mb-2.5">
      <span
        className="absolute bottom-0 left-0 w-full h-2"
        style={{ backgroundColor: color }}
      ></span>
      <h2 className={cn("relative text-sm font-bold")}>{text}</h2>
    </div>
  );
};

export default function TemplateOne({
  resumeData,
  colorPalette,
  containerWidth,
}: iProps) {
  const themeColors = colorPalette?.length > 0 ? colorPalette : DEFAULT_THEME;

  const resumeRef = useRef<HTMLDivElement | null>(null);
  const [baseWidth, setBaseWidth] = useState(800);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    // Calculate the scale factor based on the container width
    const actualBaseWidth = resumeRef.current?.offsetWidth;
    setBaseWidth(actualBaseWidth || 800);
    setScale(containerWidth / baseWidth);
  }, [containerWidth]);

  return (
    <div
      ref={resumeRef}
      className="p-3 bg-white"
      style={{
        transform: containerWidth > 0 ? `scale(${scale})` : "none",
        transformOrigin: "top left",
        width: containerWidth > 0 ? `${baseWidth}px` : "auto", // Keep the original size so scaling works correctly,
        height: "auto",
      }}
    >
      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-4 py-10" style={{ backgroundColor: themeColors[0] }}>
          <div className="flex flex-col items-center px-2">
            <div
              className="size-[100px] max-w-[110px] max-h-[110px] rounded-full grid place-content-center"
              style={{ backgroundColor: themeColors[1] }}
            >
              {resumeData.profileInfo.profilePreviewUrl ? (
                <img
                  src={resumeData.profileInfo.profilePreviewUrl}
                  alt="Profile Pic"
                  className="size-[90px] rounded-full object-cover"
                />
              ) : (
                <div style={{ color: themeColors[4] }}>
                  <UserIcon size={56} />
                </div>
              )}
            </div>

            <h2 className="text-xl font-bold mt-3">{resumeData.profileInfo.fullName}</h2>
            <p className="text-sm text-center">{resumeData.profileInfo.designation}</p>
          </div>

          <div className="m-6">
            <div className="flex flex-col gap-4">
              <ContactInfo
                icon={<MapPinHouse />}
                iconBg={themeColors[2]}
                value={resumeData.contactInfo?.location}
              />

              <ContactInfo
                icon={<MailIcon />}
                iconBg={themeColors[2]}
                value={resumeData.contactInfo?.email}
              />

              <ContactInfo
                icon={<PhoneIcon />}
                iconBg={themeColors[2]}
                value={resumeData.contactInfo?.phone}
              />

              <ContactInfo
                icon={<LinkedinIcon />}
                iconBg={themeColors[2]}
                value={resumeData.contactInfo?.linkedin}
              />

              <ContactInfo
                icon={<GithubIcon />}
                iconBg={themeColors[2]}
                value={resumeData.contactInfo?.github}
              />

              <ContactInfo
                icon={<RssIcon />}
                iconBg={themeColors[2]}
                value={resumeData.contactInfo?.website}
              />
            </div>

            <div className="mt-5">
              <Title text={"Education"} color={themeColors[1]} />

              {resumeData.education?.map((data, index) => (
                <EducationInfo
                  key={joinString("education_", index)}
                  degree={data.degree}
                  institution={data.institution}
                  duration={joinString(
                    formatYearMonth(data?.startDate),
                    "-",
                    formatYearMonth(data?.endDate)
                  )}
                />
              ))}
            </div>

            <div className="mt-5">
              <Title text={"Languages"} color={themeColors[1]} />

              {resumeData.education?.map((data, index) => (
                <LanguageSection
                  key={joinString("education_", index)}
                  degree={data.degree}
                  institution={data.institution}
                  duration={joinString(
                    formatYearMonth(data?.startDate),
                    "-",
                    formatYearMonth(data?.endDate)
                  )}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="col-span-8 pt-10 mr-10 pb-5"></div>
      </div>
    </div>
  );
}
