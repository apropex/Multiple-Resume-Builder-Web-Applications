/* eslint-disable @typescript-eslint/no-explicit-any */
//

import * as React from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
import Input from "../../components/Inputs/Input";
import useUserContext from "../../hooks/useUserContext";
import { API_PATHS } from "../../utils/apiPaths";
import axiosInstance from "../../utils/axiosInstance";

interface iProps {
  setCurrentPage: React.Dispatch<React.SetStateAction<string>>;
}

export default function Login({ setCurrentPage }: iProps) {
  const [email, setEmail] = React.useState<string>("");
  const [password, setPassword] = React.useState<string>("");
  const [error, setError] = React.useState<string | null>(null);
  const navigate = useNavigate();
  const { updateUser } = useUserContext();

  // Handle login form submit
  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Enter email and password!");
      return;
    }
    setError(null);

    try {
      const { data } = await axiosInstance.post(API_PATHS.AUTH.LOGIN, {
        email,
        password,
      });
      if (data?.token) {
        toast.success("User logged in successfully");
        localStorage.setItem("token", data.token);
        updateUser(data);
        navigate("/dashboard");
      }
    } catch (error: any) {
      if (error.response && error.response.data.message) {
        setError(error.response.data.message);
      } else {
        setError("Something went wrong, please try again later");
      }
    }
  };

  return (
    <div className="w-[90vw] md:w-[33vw] p-7 flex flex-col justify-center">
      <h3 className="text-lg font-semibold text-black">Welcome Back</h3>
      <p className="text-xs text-slate-700 mt-[5px] mb-6">
        Please enter your details to log in
      </p>

      <form onSubmit={handleLogin} className="space-y-3">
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
          Login
        </button>

        <p className="text-[13px] text-slate-800 mt-3">
          Don&apos;t have an account? Please{" "}
          <button
            type="button"
            onClick={() => {
              setCurrentPage("signup");
            }}
            className="font-medium text-primary underline cursor-pointer"
          >
            Signup
          </button>
        </p>
      </form>
    </div>
  );
}
