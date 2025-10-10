import type { Types } from "mongoose";

export interface iUser {
  name: string;
  email: string;
  password?: string;
  profileImageUrl?: string;
  _id?: string | Types.ObjectId;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface iResumeTemplate {
  theme: string;
  colorPalette: string[];
}

export interface iProfileInfo {
  profileImg?: string | null;
  profilePreviewUrl: string;
  fullName: string;
  designation: string;
  summary?: string;
}

export interface iContactInfo {
  email: string;
  phone: string;
  location: string;
  linkedin?: string;
  github?: string;
  website?: string;
}

export interface iWorkExperience {
  company: string;
  role: string;
  startDate: string;
  endDate?: string;
  description?: string;
}

export interface iEducation {
  degree: string;
  institution: string;
  startDate: string;
  endDate?: string;
}

export interface iSkills {
  name: string;
  progress: number;
}

export interface iProjects {
  title: string;
  description: string;
  github?: string;
  liveDemo?: string;
}

export interface iCertifications {
  title: string;
  issuer: string;
  year: number;
}

export interface iLanguages {
  name: string;
  progress: number;
}

export interface iResume {
  userId: Types.ObjectId;
  title: string;
  thumbnailLink?: string;
  template: iResumeTemplate;
  profileInfo: iProfileInfo;
  contactInfo: iContactInfo;
  workExperience?: iWorkExperience[];
  education?: iEducation[];
  skills?: iSkills[];
  projects?: iProjects[];
  certifications: iCertifications[];
  languages?: iLanguages[];
  interests?: string[];
  _id?: Types.ObjectId;
  createdAt?: Date;
  updatedAt?: Date;
}

export const defaultResumeData: Partial<iResume> = {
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
