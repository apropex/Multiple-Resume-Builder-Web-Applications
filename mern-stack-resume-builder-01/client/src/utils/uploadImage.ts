import { API_PATHS } from "./apiPaths";
import axiosInstance from "./axiosInstance";

export default async function uploadImage(
  file: File
): Promise<{ imageUrl: string }> {
  const formData = new FormData();
  formData.append("image", file);

  try {
    const { data } = await axiosInstance.post(
      API_PATHS.IMAGE.UPLOAD_IMAGE,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return data;
  } catch (error) {
    console.error("Error uploading file: ", error);
    throw error;
  }
}
