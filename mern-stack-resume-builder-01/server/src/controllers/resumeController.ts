//

import fs from "fs";
import path from "path";
import { defaultResumeData } from "../interfaces";
import { Resume } from "../models/Resume";
import catchAsync from "../utils/catchAsync";
import response from "../utils/response";
import { toMongoId } from "../utils/toMongoId";

export const createResume = catchAsync(async (req, res) => {
  const newResume = await Resume.create({
    userId: toMongoId(req.user?._id),
    title: req.body.title,
    ...defaultResumeData,
  });

  response(res, 201, newResume);
});

//
export const getUserResumes = catchAsync(async (req, res) => {
  const resumes = await Resume.find({ userId: req.user?._id }).sort({ updatedAt: -1 });

  response(res, 200, resumes);
});

//
export const getResumeById = catchAsync(async (req, res) => {
  const resume = await Resume.findOne({
    _id: toMongoId(req.params.id),
    userId: toMongoId(req.user?._id),
  });
  if (!resume) response(res, 404, { message: "Resume not found" });
  else response(res, 200, resume);
});

//
export const updateResume = catchAsync(async (req, res) => {
  const resume = await Resume.findOneAndUpdate(
    {
      _id: toMongoId(req.params.id),
      userId: toMongoId(req.user?._id),
    },
    req.body
  );
  if (!resume) response(res, 404, { message: "Resume not found" });
  else response(res, 200, resume);
});

//
export const deleteResume = catchAsync(async (req, res) => {
  const { params, user } = req;
  const resume = await Resume.findOne({
    _id: toMongoId(params.id),
    userId: toMongoId(user?._id),
  });

  if (!resume) return response(res, 404, { message: "Resume not found" });

  const deleted = await Resume.findOneAndDelete({
    _id: toMongoId(req.params.id),
    userId: toMongoId(req.user?._id),
  });

  if (!deleted) return response(res, 404, { message: "Failed to delete resume" });

  // Delete thumbnailLink and profilePreviewUrl image from uploads folder
  const uploadsFolder = path.join(__dirname, "..", "uploads");
  // const baseUrl = joinString(protocol, "://", get("host") ?? "");

  if (resume.thumbnailLink) {
    const oldThumbnail = path.join(uploadsFolder, path.basename(resume.thumbnailLink));
    if (fs.existsSync(oldThumbnail)) fs.unlinkSync(oldThumbnail);
  }

  if (resume.profileInfo.profilePreviewUrl) {
    const oldProfile = path.join(
      uploadsFolder,
      path.basename(resume.profileInfo.profilePreviewUrl)
    );
    if (fs.existsSync(oldProfile)) fs.unlinkSync(oldProfile);
  }

  response(res, 200, { message: "Resume deleted successfully" });
});
