//

export interface iChildren {
  children: React.ReactNode;
}

export interface iUser {
  name: string;
  email: string;
  profileImageUrl?: string;
  _id: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface iUserData {
  user: iUser;
  token: string;
}

// --- resume interfaces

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
  userId: string;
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
  _id?: string;
  createdAt?: Date;
  updatedAt?: Date;
}
