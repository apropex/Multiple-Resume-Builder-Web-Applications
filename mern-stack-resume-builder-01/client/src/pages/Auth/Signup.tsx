//

import * as React from "react";
import Input from "../../components/Inputs/Input";
import { ProfilePicSelector } from "../../components/Inputs/ProfilePicSelector";

interface iProps {
  setCurrentPage: React.Dispatch<React.SetStateAction<string>>;
}

export default function Signup({ setCurrentPage }: iProps) {
  const [profilePic, setProfilePic] = React.useState<File | null>(null);
  const [fullName, setFullName] = React.useState<string>("");
  const [email, setEmail] = React.useState<string>("");
  const [password, setPassword] = React.useState<string>("");
  const [error, setError] = React.useState<string | null>(null);

  // Handle signup form submit
  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Enter email and password!");
      return;
    }
    setError(null);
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
          value={fullName}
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
