import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import LoginComponent from "./components/LoginComponent";
import PostComponent from "./components/PostComponent";
import { LinkComponent } from "./components/LinkComponent";

function App() {
  const ProtectedRoute = ({ children }) => {
    const isLoggedIn = localStorage.getItem("token"); // or use context/state

    return isLoggedIn ? children : <Navigate to="/login" replace />;
  };
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LoginComponent />} />
          <Route
            path="/login"
            element={
              localStorage.getItem("token") ? (
                <Navigate to="/newfeed" replace />
              ) : (
                <LoginComponent />
              )
            }
          />
          <Route
            path="/newfeed"
            element={
              <ProtectedRoute>
                <PostComponent />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
