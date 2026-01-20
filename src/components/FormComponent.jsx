import React, { useEffect, useRef, useState } from "react";
import { Toaster } from "react-hot-toast";
import { createPost } from "../routing/PostAPI";
import { ButtonComponent } from "./ButtonComponent";

export const FormComponent = ({ posts, setPosts, setShowForm }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const fileRef = useRef();
  const [file, setFile] = useState();
  const [preview, setPreview] = useState("");

  // useEffect(() => {
  //   if (file) {
  //     const reader = new FileReader();
  //     reader.readAsDataURL(file);
  //     reader.onload = () => {
  //       setPreview(reader.result);
  //     };
  //   }
  // }, [file]);
  // const updateProfile = async () => {
  //   const formData = new FormData();
  //   formData.append("image", file);
  //   const res = await fetch("http://localhost:3003/testing", {
  //     method: "POST",
  //     body: formData,
  //   });
  //   const data = await res.json();
  //   console.log(data);
  // };

  return (
    <div>
      <div className="w-full h-[400px] overflow-hidden bg-white text-gray-500 p-9 box-border  rounded-3xl flex flex-col space-y-4">
        <div className=" flex justify-between items-center  p-2 border-b border-white">
          <p className="text-black text-3xl">Create Post</p>
          <div className="text-black text-2xl font-bold rounded-full w-8 h-8 flex items-center justify-center ">
            <button
              onClick={() => {
                setShowForm(false);
                setTitle("");
                setContent("");
              }}
            >
              x
            </button>
          </div>
        </div>
        <div className="flex flex-col overflow-y-auto hide-scrollbar mb-4 gap-3">
          <input
            type="text"
            placeholder="Give your post a title..."
            className="border rounded px-2 py-2 "
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <div className="relative mb-4">
            <input
              type="text"
              placeholder="Share your thought..."
              className="border px-2 py-2 rounded w-[480px] h-[90px] resize-none"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>

          <div className="relative flex flex-col gap-3">
            <input
              type="file"
              ref={fileRef}
              accept="image/*"
              onChange={(e) => {
                const selectedFile = e.target.files[0];
                setFile(selectedFile);
                setPreview(URL.createObjectURL(selectedFile));
              }}
              className="hidden"
            />

            {preview && (
              <img
                src={preview}
                alt="Preview"
                className="w-[480px] h-[120px] rounded object-cover border"
              />
            )}

            <div className="flex gap-2 ">
              <button
                onClick={() => fileRef.current?.click()}
                className=" flex justify-center px-4 py-2 h-9 bg-black text-white rounded"
              >
                Upload
              </button>

              <div>
                <ButtonComponent
                  onClick={() =>
                    createPost({
                      title,
                      content,
                      posts,
                      file,
                      setTitle,
                      setContent,
                      setPosts,
                    })
                  }
                  word="Post Create"
                  width="390px"
                  height="35px"
                />
              </div>
            </div>
          </div>
          <Toaster />
        </div>
      </div>
    </div>
  );
};
