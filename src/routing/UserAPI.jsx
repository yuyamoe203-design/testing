import React, { useState } from "react";

import { Route, Routes, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export const loginUser = async ({ email, password, navigate }) => {
  const apiUrl = import.meta.env.VITE_API_URL_LOGIN;

  try {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: email,
        password: password,
      }),
    });

    const data = await response.json();
    if (response.status.toString().startsWith("4")) {
      toast.error("Login failed!");
      return;
    } else {
      if (data.data?.token) {
        localStorage.setItem("token", data.data.token);
        localStorage.setItem("Name", data.data.name);
        localStorage.setItem("UserId", data.data.id);
        localStorage.setItem("UserImage", data.data.profilepath);
      }
      toast.success("Login successful!");
      setTimeout(() => navigate("/newfeed"), 700);
    }
  } catch (error) {
    console.log(error);
  }
};

export const getUser = async ({ setUser }) => {
  const apiUrl = import.meta.env.VITE_API_URL;
  const userId = localStorage.getItem("UserId");
  const response = await fetch(`${apiUrl}/${userId}`);

  const data = await response.json();
  setUser(data.data);
  localStorage.setItem("UserData", JSON.stringify(data.data));
  // console.log(data.data);
  return data;
};
