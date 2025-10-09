/* eslint-disable @typescript-eslint/no-explicit-any */
import { Request, Response } from "express";
import fs from "fs";
import path from "path";
import { Resume } from "../models/Resume";
import joinString from "../utils/joinString";
import response from "../utils/response";

export const uploadResumeImages = async (req: Request, res: Response) => {
  try {
    const files = req.files as Record<string, Express.Multer.File[]> | undefined;
    const resumeId = req.params.id;

    const resume = await Resume.findOne({ _id: resumeId, userId: req.user?._id });
    if (!resume) return response(res, 400, { message: "Resume not found" });

    const uploadFolder = path.resolve("uploads");
    const baseUrl = joinString(req.protocol, "://", req.get("host") ?? "");

    const newThumbnail = files?.thumbnail?.[0];
    const newProfileImage = files?.profileImage?.[0];

    if (newThumbnail) {
      try {
        if (resume.thumbnailLink) {
          const oldThumbnail = path.join(
            uploadFolder,
            path.basename(resume.thumbnailLink)
          );
          if (fs.existsSync(oldThumbnail)) fs.unlinkSync(oldThumbnail);
        }
      } catch (err) {
        console.warn("Failed to delete old thumbnail:", err);
      }

      resume.thumbnailLink = joinString(baseUrl, "/uploads/", newThumbnail.filename);
    }

    if (newProfileImage) {
      try {
        if (resume.profileInfo?.profilePreviewUrl) {
          const oldProfile = path.join(
            uploadFolder,
            path.basename(resume.profileInfo.profilePreviewUrl)
          );
          if (fs.existsSync(oldProfile)) fs.unlinkSync(oldProfile);
        }
      } catch (err) {
        console.warn("Failed to delete old profile image:", err);
      }

      resume.profileInfo = resume.profileInfo || {};
      resume.profileInfo.profilePreviewUrl = joinString(
        baseUrl,
        "/uploads/",
        newProfileImage.filename
      );
    }

    await resume.save();

    return response(res, 200, {
      message: "Images uploaded successfully",
      thumbnailLink: resume.thumbnailLink,
      profilePreviewUrl: resume.profileInfo?.profilePreviewUrl,
    });
  } catch (error: any) {
    console.error("Error uploading images", error);
    return response(res, 500, {
      message: "Failed to upload images",
      error: error.message,
    });
  }
};
