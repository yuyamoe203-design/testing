import React, { useEffect, useState } from "react";
import { CardComponent } from "./CardComponent";
import LogoutIcon from "@mui/icons-material/Logout";
import { useNavigate } from "react-router-dom";
import { getAllPost } from "../routing/PostAPI";
import { FormComponent } from "./FormComponent";
import { LinkComponent } from "./LinkComponent";
import { FriendComponent } from "./FriendComponent";
import { EventComponent } from "./EventComponent";
import { TopicComponent } from "./TopicComponent";
import { ProfileComponent } from "./ProfileComponent";

export const PostComponent = () => {
  const navigate = useNavigate();
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("Name");
    localStorage.removeItem("PostId");
    localStorage.removeItem("UserId");
    localStorage.removeItem("UserImage");
    localStorage.removeItem("UserData");
    navigate("/");
  };

  const [showForm, setShowForm] = useState(false);
  const [posts, setPosts] = useState([]);
  const username = localStorage.getItem("Name");
  // const userId = localStorage.getItem("UserId");
  // const userCap = username?.[0].toUpperCase();

  useEffect(() => {
    getAllPost({ setPosts });
  }, []);

  return (
    <div className="h-screen relative  gap-y-4 gap-7">
      <div className="flex items-center justify-baseline h-[70px] w-full bg-white sticky top-0 z-10">
        <div className="text-black  ml-220">
          <p>Logged in as,</p>
          <p>{username}</p>
        </div>
        <button
          className="text-black    border-2  w-[85px] h-[33px]"
          onClick={logout}
        >
          <LogoutIcon />
          logout
        </button>
      </div>
      <div className="  relative mt-4 ml-15">
        <div className="flex gap-6">
          <div className=" flex flex-col gap-y-4 h-screen overflow-y-auto hide-scrollbar">
            <ProfileComponent />

            <LinkComponent />
            <TopicComponent />
          </div>

          <div className="flex flex-col gap-y-4 h-screen overflow-y-auto hide-scrollbar ">
            <div className=" justify-center items-center space-x-4 text-black m-auto px-2 py-1">
              {!showForm && (
                <div className="flex-col justify-center items-center space-x-4 text-black m-auto px-2 py-3 space-y-3 box-border rounded-2xl w-[550px] h-[90px] bg-white">
                  <div className="flex justify-between bg-white p-5 rounded-2xl  box-border   ">
                    <div className="flex justify-center bg-black text-white items-center border-2 rounded-4xl w-10 h-10">
                      <p>{username?.[0].toUpperCase()}</p>
                    </div>
                    <button
                      className="border-2 rounded-3xl w-[450px] h-10 text-gray-400 bg-white "
                      onClick={() => {
                        setShowForm(true);
                      }}
                    >
                      What's on your mind,{username}?
                    </button>
                    <button
                      className="w-10 h-10 rounded-4xl bg-black text-white  "
                      onClick={() => {
                        setShowForm(true);
                      }}
                    >
                      +
                    </button>
                  </div>
                </div>
              )}
              <div className="flex flex-col ">
                {showForm && (
                  <FormComponent
                    posts={posts}
                    setPosts={setPosts}
                    setShowForm={setShowForm}
                  />
                )}
              </div>
            </div>
            {posts.map((p) => (
              <CardComponent key={p._id} posts={p} setPosts={setPosts} />
            ))}
          </div>
          <div className="flex flex-col gap-y-4 h-screen overflow-y-auto hide-scrollbar">
            <FriendComponent />
            <EventComponent />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostComponent;
