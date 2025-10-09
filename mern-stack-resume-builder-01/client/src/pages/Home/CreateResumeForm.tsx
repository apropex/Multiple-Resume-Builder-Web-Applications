/* eslint-disable @typescript-eslint/no-explicit-any */
//

import * as React from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
import Input from "../../components/Inputs/Input";
import { API_PATHS } from "../../utils/apiPaths";
import axiosInstance from "../../utils/axiosInstance";
import joinString from "../../utils/joinString";

export default function CreateResumeForm() {
  const [title, setTitle] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const navigate = useNavigate();

  // Handle create resume
  const handleCreateResume = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!title.trim()) return setError("Please enter resume title");

    // create resume
    try {
      const { data } = await axiosInstance.post(API_PATHS.RESUME.CREATE, { title });
      if (data?._id) navigate(joinString("/resume/", data._id));
    } catch (error: any) {
      const errMsg =
        error.response?.data?.message || "Something went wrong, please try again later";
      toast.error(errMsg);
      setError(errMsg);
    }
  };

  //
  return (
    <div className="w-[90vw] md:w-[70vw] p-7 flex flex-col justify-center">
      <h3 className="text-lg font-semibold text-black">Create New Resume</h3>
      <p className="text-xs text-slate-700 mt-[5px] mb-3">
        Give your resume a title to get started. You can edit all details later.
      </p>

      <form onSubmit={handleCreateResume}>
        <Input
          label="Resume Title"
          value={title}
          onChange={({ target }) => setTitle(target.value)}
          placeholder="Eg: Mike's Resume"
          type="text"
        />

        <p className="text-xs text-red-500 py-2.5">{error && error}</p>

        <button type="submit" className="btn-primary">
          Create Resume
        </button>
      </form>
    </div>
  );
}
