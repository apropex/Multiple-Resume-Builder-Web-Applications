/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CircleAlertIcon,
  DownloadIcon,
  Palette,
  SaveIcon,
  Trash2Icon,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router";
import TitleInput from "../../components/Inputs/TitleInput";
import DashboardLayout from "../../components/layouts/DashboardLayout";
import StepProgress from "../../components/StepProgress";
import type { iResume } from "../../types";
import { API_PATHS } from "../../utils/apiPaths";
import axiosInstance from "../../utils/axiosInstance";
import errorHandler from "../../utils/errorHandler";
import ContactInfoForm from "./Forms/ContactInfoForm";
import EducationDetailsForm from "./Forms/EducationDetailsForm";
import ProfileInfoForm from "./Forms/ProfileInfoForm";
import ProjectsInfoForm from "./Forms/ProjectsInfoForm";
import SkillsInfoForm from "./Forms/SkillsInfoForm";
import WorkExperienceForm from "./Forms/WorkExperienceForm";

export type tResume = Omit<iResume, "userId"> & { userId?: string };

// default resume data
const defaultResumeData: tResume = {
  title: "",
  thumbnailLink: "",
  profileInfo: {
    profileImg: null,
    profilePreviewUrl: "",
    fullName: "",
    designation: "",
    summary: "",
  },
  template: {
    theme: "",
    colorPalette: [],
  },
  contactInfo: {
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    github: "",
    website: "",
  },
  workExperience: [
    {
      company: "",
      role: "",
      startDate: "",
      endDate: "",
      description: "",
    },
  ],
  education: [
    {
      degree: "",
      institution: "",
      startDate: "",
      endDate: "",
    },
  ],
  skills: [
    {
      name: "",
      progress: 0,
    },
  ],
  projects: [
    {
      title: "",
      description: "",
      github: "",
      liveDemo: "",
    },
  ],
  certifications: [
    {
      title: "",
      issuer: "",
      year: 0,
    },
  ],
  languages: [
    {
      name: "",
      progress: 0,
    },
  ],
  interests: [],
};

export default function EditResume() {
  const { resumeId } = useParams();
  const navigate = useNavigate();

  const resumeRef = useRef(null);
  const resumeDownloadRef = useRef(null);

  const [baseWidth, setBaseWidth] = useState<number>(800);
  const [openThemeSelector, setOpenThemeSelector] = useState<boolean>(false);
  const [openPreviewModel, setOpenPreviewModel] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<string>("projects");
  const [progress, setProgress] = useState<number>(0);
  const [resumeData, setResumeData] = useState(defaultResumeData);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Validate inputs
  const validateAndNext = (e) => {};

  // Function to navigate to the next page
  const goToNextStep = () => {};

  // Function to navigate to teh previous page
  const goBack = () => {};

  const renderForm = () => {
    switch (currentPage) {
      case "profile-info":
        return (
          <ProfileInfoForm
            profileDate={resumeData?.profileInfo}
            updateSection={(key, value) => {
              updateSection("profileInfo", key, value);
            }}
            onNext={validateAndNext}
          />
        );

      case "contact-info":
        return (
          <ContactInfoForm
            contactInfo={resumeData?.contactInfo}
            updateSection={(key, value) => {
              updateSection("contactInfo", key, value);
            }}
          />
        );

      case "work-experience":
        return (
          <WorkExperienceForm
            workExperience={resumeData?.workExperience}
            updateArrayItem={(index, key, value) => {
              updateArrayItem("workExperience", index, key, value);
            }}
            addArrayItem={(newItem) => addArrayItem("workExperience", newItem)}
            removeArrayItem={(index) => removeArrayItem("workExperience", index)}
          />
        );

      case "education-info":
        return (
          <EducationDetailsForm
            educationInfo={resumeData?.education}
            updateArrayItem={(index, key, value) => {
              updateArrayItem("education", index, key, value);
            }}
            addArrayItem={(newItem) => addArrayItem("education", newItem)}
            removeArrayItem={(index) => removeArrayItem("education", index)}
          />
        );

      case "skills":
        return (
          <SkillsInfoForm
            skillsInfo={resumeData?.skills}
            updateArrayItem={(index, key, value) => {
              updateArrayItem("skills", index, key, value);
            }}
            addArrayItem={(newItem) => addArrayItem("skills", newItem)}
            removeArrayItem={(index) => removeArrayItem("skills", index)}
          />
        );

      case "projects":
        return (
          <ProjectsInfoForm
            projectsInfo={resumeData?.projects}
            updateArrayItem={(index, key, value) => {
              updateArrayItem("projects", index, key, value);
            }}
            addArrayItem={(newItem) => addArrayItem("projects", newItem)}
            removeArrayItem={(index) => removeArrayItem("projects", index)}
          />
        );

      default:
        return null;
    }
  };

  // Update simple nested object (Like profileInfo, contactInfo, etc.)
  const updateSection = <K extends keyof tResume>(
    section: K,
    key: string,
    value: any
  ) => {
    setResumeData((prev) => {
      const sectionValue = prev[section];

      if (typeof sectionValue === "object" && sectionValue !== null) {
        return {
          ...prev,
          [section]: {
            ...sectionValue,
            [key]: value,
          },
        };
      }

      return {
        ...prev,
        [section]: value,
      };
    });
  };

  // Update array items (Like workExperience[0], skills[1], etc.)
  const updateArrayItem = (
    section: keyof tResume,
    index: number,
    key: string,
    value: string
  ) => {
    setResumeData((prev) => {
      const values = prev[section];

      let updatedArray: any[] = [];

      if (Array.isArray(values)) {
        updatedArray = [...values];
      }

      if (key === null) {
        updatedArray[index] = values;
      } else {
        updatedArray[index] = {
          ...updatedArray?.[index],
          [key]: value,
        };
      }

      return {
        ...prev,
        [section]: updatedArray,
      };
    });
  };

  // Add item to array
  const addArrayItem = (section: keyof tResume, newItem: Record<string, any>) => {
    setResumeData((prev) => {
      const values = prev[section];

      if (Array.isArray(values)) {
        return {
          ...prev,
          [section]: [...values, newItem],
        };
      }

      return prev;
    });
  };

  // Remove item from array
  const removeArrayItem = (section: keyof tResume, index: number) => {
    setResumeData((prev) => {
      const values = prev[section];

      if (Array.isArray(values)) {
        return {
          ...prev,
          [section]: [...values].splice(index, 1),
        };
      }

      return prev;
    });
  };

  // Fetch resume info by ID
  const fetchResumeDetailsById = async () => {
    try {
      const { data } = (await axiosInstance.get(
        API_PATHS.RESUME.GET_BY_ID(resumeId || "")
      )) as { data: iResume };

      if (data && data.profileInfo) {
        setResumeData((prev) => ({
          ...prev,
          title: data.title || "Untitled",
          template: data.template || prev.template,
          profileInfo: data.profileInfo || prev.profileInfo,
          contactInfo: data.contactInfo || prev.contactInfo,
          workExperience: data.workExperience || prev.workExperience,
          education: data.education || prev.education,
          skills: data.skills || prev.skills,
          projects: data.projects || prev.projects,
          certifications: data.certifications || prev.certifications,
          languages: data.languages || prev.languages,
          interests: data.interests || prev.interests,
        }));
      }
    } catch (error) {
      errorHandler(error);
    }
  };

  // upload thumbnail and resume profile image
  const uploadResumeImage = async () => {};

  const updateResumeDetails = async () => {};

  // Delete resume
  const handleDeleteResume = async () => {};

  // download resume
  // const reactToPrint = useReactToPrint({contentRef: resumeDownloadRef})

  // Function to update baseWidth based on the resume container size
  const updateBaseWidth = () => {};

  useEffect(() => {
    if (!window) return;

    updateBaseWidth();
    window.addEventListener("resize", updateBaseWidth);

    if (resumeId) fetchResumeDetailsById();

    return () => window.removeEventListener("resize", updateBaseWidth);
  }, []);

  //
  return (
    <DashboardLayout>
      <div>
        <div className="flex items-center justify-between gap-5 bg-white rounded-lg border border-purple-100 py-3 px-4 mb-4">
          <TitleInput
            title={resumeData.title!}
            setTitle={(title: string) =>
              setResumeData((prev) => ({
                ...prev,
                title,
              }))
            }
          />

          <div className="flex items-center gap-4">
            <button
              className="btn-small-light"
              onClick={() => setOpenThemeSelector(true)}
            >
              <Palette size={18} />
              <span className="hidden md:block">Change Theme</span>
            </button>

            <button className="btn-small-light" onClick={handleDeleteResume}>
              <Trash2Icon size={18} />
              <span className="hidden md:block">Delete</span>
            </button>

            <button className="btn-small-light" onClick={() => setOpenPreviewModel(true)}>
              <DownloadIcon size={18} />
              <span className="hidden md:block">Preview & Download</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-white rounded-lg border border-purple-100 overflow-hidden">
            <StepProgress progress={progress} />

            {renderForm()}

            <div className="mx-5">
              {errorMsg && (
                <div className="flex items-center gap-2 text-[11px] font-medium text-amber-600 bg-amber-100 px-2 py-0.5 rounded">
                  <CircleAlertIcon size={20} /> {errorMsg}
                </div>
              )}

              <div className="flex items-end justify-end gap-3 mt-3 mb-5">
                <button className="btn-small-light" onClick={goBack} disabled={isLoading}>
                  <ArrowLeftIcon size={18} /> Back
                </button>
                <button
                  className="btn-small-light"
                  onClick={uploadResumeImage}
                  disabled={isLoading}
                >
                  <SaveIcon size={18} /> {isLoading ? "Updating..." : "Save & Exit"}
                </button>
                <button
                  className="btn-small"
                  onClick={validateAndNext}
                  disabled={isLoading}
                >
                  {currentPage === "additionalInfo" && <DownloadIcon size={18} />}
                  {currentPage === "additionalInfo" ? "Preview & Download" : "Next"}
                  {currentPage !== "additionalInfo" && <ArrowRightIcon size={18} />}
                </button>
              </div>
            </div>
          </div>

          <div ref={resumeRef} className="h-[100vh]">
            {/* Resume Template */}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
