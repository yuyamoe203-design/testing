import React, { useEffect, useRef, useState } from "react";
import { EditProfileComponent } from "./EditProfileComponent";
import { updateProfile } from "../routing/ProfileAPI";
import { getUser } from "../routing/UserAPI";
import SettingsIcon from "@mui/icons-material/Settings";

export const ProfileComponent = () => {
  const username = localStorage.getItem("Name");
  const userImage = localStorage.getItem("UserImage");
  const fileRef = useRef();
  const [file, setFile] = useState();
  const [preview, setPreview] = useState("");
  useEffect(() => {
    getUser({ setUser });
  }, []);
  const [user, setUser] = useState();
  const [profile, setProfile] = useState(false);
  const [avatar, setAvatar] = useState(null);

  useEffect(() => {
    if (user?.avatarUrl) {
      setAvatar(user.avatarUrl);
    }
  }, [user]);

  // useEffect(() => {
  //   if (file) {
  //     const url = URL.createObjectURL(file);
  //     setPreview(url);
  //   }
  // },[file]);

  // useEffect(() => {
  //   if (file) {
  //     const reader = new FileReader();
  //     reader.readAsDataURL(file);
  //     reader.onload = () => {
  //       alert(reader.result);
  //       setPreview(reader.result);
  //     };
  //   }
  // }, [file]);

  // useEffect(() => {
  //   const fetchUser = async () => {
  //     const userId = localStorage.getItem("UserId");
  //     const res = await fetch(`${apiUrl}/${userId}`);
  //     const data = await res.json();
  //     setUser(data.data || {});
  //   };
  //   fetchUser();
  // }, []);
  if (!user) return <p>Loading...</p>;
  return (
    <div className="w-[300px] bg-white rounded-2xl shadow p-4">
      <div className="flex items-start gap-4">
        <div className="flex flex-col items-center gap-2">
          <div className="flex gap-4 justify-between">
            <div className="flex items-center justify-center bg-white text-white rounded-full w-16 h-16 text-xl font-bold">
              <div className="flex justify-center  items-center border-2 rounded-full w-11 h-5">
                <img
                  src={
                    avatar
                      ? avatar.startsWith("data:")
                        ? avatar
                        : `http://localhost:3003/${avatar}`
                      : "/default-avatar.png"
                  }
                  alt="avatar"
                  className="w-full h-11 rounded-full object-cover"
                />

                {/* <span className="w-full h-full object-cover text-black">
                  {username?.[0].toUpperCase()}
                </span> */}
              </div>
            </div>

            <div className="flex items-center justify-between px-4 py-2 gap-4">
              <p className="text-black text-lg font-medium">{username}</p>

              <button
                onClick={() => setProfile(true)}
                className="flex items-center justify-center w-9 h-8 rounded-full  hover:bg-gray-100"
              >
                <SettingsIcon fontSize="small" />
              </button>
            </div>
            {profile && (
              <div className="fixed inset-0 bg-opacity-30 flex items-center justify-center rounded ">
                <div className="bg-white p-6 rounded-xl shadow-lg w-[400px] min-h-[400px] relative">
                  <button
                    className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
                    onClick={() => setProfile(false)}
                  >
                    X
                  </button>

                  <EditProfileComponent user={user} setUser={setUser} />
                </div>
              </div>
            )}
          </div>
          <div className="flex justify-between gap-x-8 mt-4 ml-3">
            <div className="flex flex-col items-center">
              <p className="font-bold text-2xl ">24</p>
              <p className="text-gray-500 text-sm">posts</p>
            </div>

            <div className="flex flex-col items-center">
              <p className="font-bold text-lg">24</p>
              <p className="text-gray-500 text-sm">posts</p>
            </div>

            <div className="flex flex-col items-center">
              <p className="font-bold text-lg">24</p>
              <p className="text-gray-500 text-sm">posts</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
