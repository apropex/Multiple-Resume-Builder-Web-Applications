import { model, Schema } from "mongoose";

import {
  type iCertifications,
  type iContactInfo,
  type iEducation,
  type iLanguages,
  type iProfileInfo,
  type iProjects,
  type iResume,
  type iResumeTemplate,
  type iSkills,
  type iWorkExperience,
} from "../interfaces";

const rmvId = { _id: false };

const ResumeTemplate = new Schema<iResumeTemplate>(
  {
    theme: { type: String },
    colorPalette: { type: [String] },
  },
  rmvId,
);

const ProfileInfo = new Schema<iProfileInfo>(
  {
    profilePreviewUrl: { type: String },
    fullName: { type: String },
    designation: { type: String },
    summary: { type: String },
  },
  rmvId,
);

const ContactInfo = new Schema<iContactInfo>(
  {
    email: { type: String },
    phone: { type: String },
    location: { type: String },
    linkedin: { type: String },
    github: { type: String },
    website: { type: String },
  },
  rmvId,
);

const WorkingExperience = new Schema<iWorkExperience>(
  {
    company: { type: String },
    role: { type: String },
    startDate: { type: String },
    endDate: { type: String },
    description: { type: String },
  },
  rmvId,
);

const Education = new Schema<iEducation>(
  {
    degree: { type: String },
    institution: { type: String },
    startDate: { type: String },
    endDate: { type: String },
  },
  rmvId,
);

const Skills = new Schema<iSkills>(
  {
    name: { type: String },
    progress: { type: Number },
  },
  rmvId,
);

const Projects = new Schema<iProjects>(
  {
    title: { type: String },
    description: { type: String },
    github: { type: String },
    liveDemo: { type: String },
  },
  rmvId,
);

const Certifications = new Schema<iCertifications>(
  {
    title: { type: String },
    issuer: { type: String },
    year: { type: Number },
  },
  rmvId,
);

const Languages = new Schema<iLanguages>(
  {
    name: { type: String },
    progress: { type: Number },
  },
  rmvId,
);

const ResumeSchema = new Schema<iResume>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    thumbnailLink: { type: String },
    template: ResumeTemplate,
    profileInfo: ProfileInfo,
    contactInfo: ContactInfo,
    workExperience: [WorkingExperience],
    education: [Education],
    skills: [Skills],
    projects: [Projects],
    certifications: [Certifications],
    languages: [Languages],
    interests: [String],
  },
  { timestamps: true },
);

export const Resume = model<iResume>("Resume", ResumeSchema);
