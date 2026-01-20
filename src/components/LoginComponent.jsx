import React, { useState } from "react";

import { loginUser } from "../routing/UserAPI";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";

import { Toaster } from "react-hot-toast";
import { ButtonComponent } from "./ButtonComponent";
import { useNavigate } from "react-router-dom";

export const LoginComponent = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  return (
    <div className=" h-screen flex justify-center items-center  ">
      <div className="bg-gray-200 text-black   px-6 py-9 space-y-3 box-border rounded-2xl h-[400px]">
        <h2 className="text-2xl font-bold text-center">Welcome Back</h2>

        <div className="w-[300px] bg-gray-200 p-2 box-border flex flex-col space-y-4">
          <label className="text-sm font-medium">Email Address</label>
          <div className="relative">
            <EmailOutlinedIcon
              sx={{ fontSize: 20 }}
              className="absolute left-3 top-1/2 -translate-y-1/2"
            />
            <input
              type="email"
              required
              placeholder="your@email.com"
              className="w-full border rounded pl-10 pr-3 py-2 text-sm outline-none focus:ring-1 focus:ring-black"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <label className="text-sm font-medium">Password</label>
          <div className="relative">
            <LockOutlinedIcon
              sx={{ fontSize: 20 }}
              className="absolute left-3 top-1/2 -translate-y-1/2"
            />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              className="w-full border rounded pl-10 pr-10 py-2 text-sm outline-none focus:ring-1 focus:ring-black"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              {showPassword ? (
                <VisibilityOffOutlinedIcon sx={{ fontSize: 20 }} />
              ) : (
                <VisibilityOutlinedIcon sx={{ fontSize: 20 }} />
              )}
            </button>
          </div>
        </div>

        <Toaster />
        <div className="py-2">
          <ButtonComponent
            onClick={() => loginUser({ email, password, navigate })}
            word="Sign in"
          />
          <p className="  py-5 text-center">Forget Password?</p>
        </div>
      </div>
    </div>
  );
};
export default LoginComponent;
