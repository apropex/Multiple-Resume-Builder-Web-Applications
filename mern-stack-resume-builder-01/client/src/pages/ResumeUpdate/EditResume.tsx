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
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router";
import TitleInput from "../../components/Inputs/TitleInput";
import DashboardLayout from "../../components/layouts/DashboardLayout";
import RenderResume from "../../components/ResumeTemplates/RenderResume";
import StepProgress from "../../components/StepProgress";
import type { iResume } from "../../types";
import { API_PATHS } from "../../utils/apiPaths";
import axiosInstance from "../../utils/axiosInstance";
import errorHandler from "../../utils/errorHandler";
import joinString from "../../utils/joinString";
import AdditionalInfoForm from "./Forms/AdditionalInfoForm";
import CertificationInfoForm from "./Forms/CertificationInfoForm";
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

const sections = [
  "profile-info",
  "contact-info",
  "work-experience",
  "education-info",
  "skills",
  "projects",
  "certifications",
  "additional-info",
];

export default function EditResume() {
  const { resumeId } = useParams() as { resumeId: string };
  const navigate = useNavigate();

  const resumeRef = useRef<HTMLDivElement | null>(null);
  const resumeDownloadRef = useRef(null);

  const [baseWidth, setBaseWidth] = useState<number>(800);
  const [openThemeSelector, setOpenThemeSelector] = useState<boolean>(false);
  const [openPreviewModel, setOpenPreviewModel] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<string>("profile-info");
  const [progress, setProgress] = useState<number>(0);
  const [resumeData, setResumeData] = useState(defaultResumeData);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Validate inputs
  const validateAndNext = () => {
    const errors = [];

    switch (currentPage) {
      case "profile-info":
        if (currentPage === "profile-info") {
          const { fullName, designation, summary } = resumeData.profileInfo;
          if (!fullName.trim()) errors.push("Full Name is required");
          if (!designation.trim()) errors.push("Designation is required");
          if (!summary?.trim()) errors.push("Summary is required");
        }
        break;

      case "contact-info":
        if (currentPage === "contact-info") {
          const { email, phone } = resumeData.contactInfo;
          if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email))
            errors.push("Valid email is required");
          if (!phone) errors.push("Phone number is required");
        }
        break;

      case "work-experience":
        resumeData.workExperience?.forEach(({ company, role, startDate, endDate }, i) => {
          if (!company.trim()) errors.push(`Company is required in experience ${i + 1}`);
          if (!role.trim()) errors.push(`Role is required in experience ${i + 1}`);
          if (!startDate || !endDate)
            errors.push(`Start-date and end-date is required in experience ${i + 1}`);
        });
        break;

      case "education-info":
        resumeData.education?.forEach(
          ({ degree, institution, startDate, endDate }, i) => {
            if (!degree.trim()) errors.push(`Degree is required in education ${i + 1}`);
            if (!institution.trim())
              errors.push(`Institution is required in education ${i + 1}`);
            if (!startDate || !endDate)
              errors.push(`Start-date and end-date is required in education ${i + 1}`);
          }
        );
        break;

      case "skills":
        resumeData.skills?.forEach(({ name, progress }, i) => {
          const p = Number(progress);
          if (!name.trim()) errors.push(`Name is required in skill ${i + 1}`);
          if (p < 1 || p > 100)
            errors.push(`Skill progress must be in between 1 to 5 in skill ${i + 1}`);
        });
        break;

      case "projects":
        resumeData.projects?.forEach(({ title, description }, i) => {
          if (!title.trim()) errors.push(`Title is required in project ${i + 1}`);
          if (!description.trim())
            errors.push(`Description is required in project ${i + 1}`);
        });
        break;

      case "certifications":
        resumeData.certifications?.forEach(({ title, issuer }, i) => {
          if (!title.trim()) errors.push(`Title is required in certificate ${i + 1}`);
          if (!issuer.trim()) errors.push(`Issuer is required in certificate ${i + 1}`);
        });
        break;

      case "additional-info":
        if (
          resumeData.languages?.length === 0 ||
          !resumeData.languages?.[0].name?.trim()
        ) {
          errors.push("At least language is required");
        }
        if (resumeData.interests?.length === 0 || !resumeData.interests?.[0].trim()) {
          errors.push("At least interest is required");
        }
        break;

      default:
        break;
    }

    if (errors.length > 0) {
      setErrorMsg(errors.join(", "));
      return;
    }

    // Move to next page
    setErrorMsg("");
    goToNextStep();
  };

  // Function to navigate to the next page
  const goToNextStep = () => {
    if (currentPage === "additional-info") setOpenPreviewModel(true);

    const currentIndex = sections.indexOf(currentPage);

    if (currentIndex < sections.length - 1) {
      const nextIndex = currentIndex + 1;
      setCurrentPage(sections[nextIndex]);

      // Set progress as percentage
      const percent = Math.round((nextIndex / (sections.length - 1)) * 100);
      setProgress(percent);

      if (window) window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Function to navigate to teh previous page
  const goBack = () => {
    if (currentPage === "profile-info") navigate("/dashboard");

    const currentIndex = sections.indexOf(currentPage);

    if (currentIndex > 0) {
      const prevIndex = currentIndex - 1;
      setCurrentPage(sections[prevIndex]);

      // Set progress as percentage
      const percent = Math.round((prevIndex / (sections.length - 1)) * 100);
      setProgress(percent);

      if (window) window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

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

      case "certifications":
        return (
          <CertificationInfoForm
            certificateInfo={resumeData?.certifications}
            updateArrayItem={(index, key, value) => {
              updateArrayItem("certifications", index, key, value);
            }}
            addArrayItem={(newItem) => addArrayItem("certifications", newItem)}
            removeArrayItem={(index) => removeArrayItem("certifications", index)}
          />
        );

      case "additional-info":
        return (
          <AdditionalInfoForm
            languageInfo={resumeData?.languages}
            interestInfo={resumeData?.interests}
            updateArrayItem={(section, index, key, value) => {
              updateArrayItem(section, index, key, value);
            }}
            addArrayItem={(section, newItem) => addArrayItem(section, newItem)}
            removeArrayItem={(section, index) => removeArrayItem(section, index)}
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
    key: string | null,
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
  const addArrayItem = (
    section: keyof tResume,
    newItem: Record<string, any> | string
  ) => {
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
  const uploadResumeImage = async () => {
    try {
      setIsLoading(true);

      fixTailwindColors(resumeRef.current);
      const imageDataUrl = await captureElementAsImage(resumeRef.current);

      // Convert base64 to File
      const thumbnailFile = dataURLtoFile(
        imageDataUrl,
        joinString("resume-", resumeId, ".png")
      );

      const profileImageFile = resumeData?.profileInfo?.profileImg || null;

      const formData = new FormData();

      if (profileImageFile) formData.append("profileImage", profileImageFile);
      if (thumbnailFile) formData.append("thumbnail", thumbnailFile);

      const { data: uploadResponse } = await axiosInstance.put(
        API_PATHS.RESUME.UPLOAD_IMAGE(resumeId),
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      const { thumbnailLink, profilePreviewUrl } = uploadResponse;

      // Call the second API to update other resume data
      await updateResumeDetails(thumbnailLink, profilePreviewUrl);

      toast.success("Resume update successfully");
      navigate("/dashboard");

      // 4hr15mnt
    } catch (error) {
      console.log(error);
    }
  };

  const updateResumeDetails = async () => {};

  // Delete resume
  const handleDeleteResume = async () => {};

  // download resume
  // const reactToPrint = useReactToPrint({contentRef: resumeDownloadRef})

  // Function to update baseWidth based on the resume container size
  const updateBaseWidth = () => {
    if (resumeRef?.current) {
      setBaseWidth(resumeRef.current.offsetWidth);
    }
  };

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

            <RenderResume
              templatedId={resumeData?.template?.theme}
              resumeData={resumeData}
              colorPalette={resumeData?.template?.colorPalette || []}
              containerWidth={baseWidth}
            />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
