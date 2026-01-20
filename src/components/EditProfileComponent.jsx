import React, { useEffect, useRef, useState } from "react";
import { updateProfile } from "../routing/ProfileAPI";
import { LockClosedIcon, UserIcon } from "@heroicons/react/24/solid";

export const EditProfileComponent = () => {
  const fileRef = useRef();
  const [file, setFile] = useState();
  const [preview, setPreview] = useState("");

  useEffect(() => {
    if (file) {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        // alert(reader.result);
        setPreview(reader.result);
      };
    }
  }, [file]);

  return (
    <div className="flex flex-col gap-4 items-center">
      <h2 className="flex items-start font-bold">Edit Profile</h2>
      <div className="flex flex-col items-center gap-2">
        <input
          type="file"
          ref={fileRef}
          accept="image/*"
          onChange={(e) => setFile(e.target.files[0])}
          style={{ display: "none" }}
        />
        <img
          src={preview || "/default-avatar.png"}
          alt="image"
          className="w-20 h-20 rounded-full object-cover border 
           border-gray-300"
        />
        <button
          onClick={() => fileRef.current.click()}
          className="px-2 w-[100px]  h-7 border rounded-lg bg-black text-white hover:bg-gray-500"
        >
          Upload
        </button>
      </div>

      <div className="flex flex-col gap-1 ">
        <div className="flex font-bold">
          <UserIcon className="w-11 h-5" />
          <p>Username</p>
        </div>

        <input
          type="text"
          className="w-[350px] h-10 px-3 border rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Enter at least 3 characters"
        />
        <p className="text-gray-400 text-sm">At least 3 characters</p>
      </div>

      <div className="flex flex-col gap-1">
        <div className="flex font-bold">
          <LockClosedIcon className="w-11 h-5" />
          <p>New Password(optional)</p>
        </div>

        <input
          type="text"
          className="w-[350px] h-10 px-3 border rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Enter at least 6 characters"
        />
        <p className="text-gray-400 text-sm">At least 6 characters</p>
      </div>

      <div className="flex gap-12">
        <button
          className="w-30 h-10 bg-black text-white rounded-lg hover:bg-gray-600"
          onClick={() => {
            setPreview(null);
            setFile(null);
            if (fileRef.current) fileRef.current.value = "";
          }}
        >
          Clear
        </button>
        <button
          className="w-30 h-10 bg-black text-white rounded-lg hover:bg-gray-600"
          onClick={() => updateProfile({ preview: preview })}
        >
          Save
        </button>
      </div>
    </div>
  );
};
