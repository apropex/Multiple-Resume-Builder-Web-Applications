/* eslint-disable @typescript-eslint/no-explicit-any */
//

import * as React from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
import Input from "../../components/Inputs/Input";
import { ProfilePicSelector } from "../../components/Inputs/ProfilePicSelector";
import useUserContext from "../../hooks/useUserContext";
import { API_PATHS } from "../../utils/apiPaths";
import axiosInstance from "../../utils/axiosInstance";
import uploadImage from "../../utils/uploadImage";

interface iProps {
  setCurrentPage: React.Dispatch<React.SetStateAction<string>>;
}

export default function Signup({ setCurrentPage }: iProps) {
  const [profilePic, setProfilePic] = React.useState<File | null>(null);
  const [name, setFullName] = React.useState<string>("");
  const [email, setEmail] = React.useState<string>("");
  const [password, setPassword] = React.useState<string>("");
  const [error, setError] = React.useState<string | null>(null);
  const navigate = useNavigate();
  const { updateUser } = useUserContext();

  // Handle signup form submit
  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const fields = {
      profilePic: profilePic ? null : "Select a profile pic!",
      name: name ? null : "Enter a full name!",
      email: email ? null : "Enter an email!",
      password: password ? null : "Enter a password!",
    };

    for (const key in fields) {
      if (fields[key as keyof typeof fields]) {
        setError(fields[key as keyof typeof fields]);
        return;
      }
    }

    try {
      // Upload image
      const { imageUrl } = await uploadImage(profilePic as File);
      const profileImageUrl = imageUrl || "";

      // Upload data to database
      const { data } = await axiosInstance.post(API_PATHS.AUTH.REGISTER, {
        name,
        email,
        password,
        profileImageUrl,
      });

      if (data?.token) {
        toast.success("User created successfully!");
        localStorage.setItem("token", data.token);
        updateUser(data);
        navigate("/dashboard");
      }
    } catch (error: any) {
      const errMsg =
        error.response?.data?.message ||
        "Something went wrong, please try again later";
      toast.error(errMsg);
      setError(errMsg);
    }
  };

  return (
    <div className="w-[90vw] md:w-[33vw] p-7 flex flex-col justify-center">
      <h3 className="text-lg font-semibold text-black">Create an Account</h3>
      <p className="text-xs text-slate-700 mt-[5px] mb-6">
        Join us today by entering your details below
      </p>

      <form onSubmit={handleLogin} className="space-y-3">
        <ProfilePicSelector image={profilePic} setImage={setProfilePic} />

        <Input
          value={name}
          required
          onChange={({ target }) => setFullName(target.value)}
          label="Full Name"
          placeholder="John Doe"
          type="text"
        />

        <Input
          value={email}
          required
          onChange={({ target }) => setEmail(target.value)}
          label="Email Address"
          placeholder="john@example.com"
          type="email"
        />

        <Input
          value={password}
          required
          onChange={({ target }) => setPassword(target.value)}
          label="Password"
          placeholder="********"
          type="password"
        />

        {error && <p className="text-red-500 text-xs pb-2.5">{error}</p>}

        <button type="submit" className="uppercase btn-primary">
          Sign Up
        </button>

        <p className="text-[13px] text-slate-800 mt-3">
          Already have an account? Please{" "}
          <button
            type="button"
            onClick={() => {
              setCurrentPage("login");
            }}
            className="font-medium text-primary underline cursor-pointer"
          >
            Login
          </button>
        </p>
      </form>
    </div>
  );
}
