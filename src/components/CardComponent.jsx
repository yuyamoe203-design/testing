import React, { createContext, useEffect, useState } from "react";
import FavoriteIcon from "@mui/icons-material/Favorite";
// import ChatBubbleIcon from "@mui/icons-material/ChatBubble";
// import ShareIcon from "@mui/icons-material/Share";

import moment from "moment";
import { toggleLike, getLikeCount } from "../routing/LikeAPI";
import {
  ChatBubbleLeftRightIcon,
  ShareIcon,
} from "@heroicons/react/24/outline";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import { getCommentCount, toggleComment } from "../routing/CommentAPI";
import { getShareCount, toggleShare } from "../routing/ShareAPI";

export const CardComponent = ({ posts, setPosts }) => {
  const userId = localStorage.getItem("UserId");
  const userData = JSON.parse(localStorage.getItem("UserData"));

  const [liked, setLiked] = useState(posts.isLiked);
  const [likeCount, setLikeCount] = useState(0);
  const [commentCount, setCommentCount] = useState(0);
  const [shareCount, setShareCount] = useState(0);

  useEffect(() => {
    const loadLikeCount = async () => {
      const data = await getLikeCount({ postId: posts._id });
      setLikeCount(data.likeCount || 0);
    };

    if (posts?._id) loadLikeCount();
  }, [posts?._id]);

  useEffect(() => {
    const loadCommentCount = async () => {
      const data = await getCommentCount({ postId: posts._id });
      setCommentCount(data.commentCount || 0);
    };

    if (posts?._id) loadCommentCount();
  }, [posts?._id]);

  useEffect(() => {
    const loadShareCount = async () => {
      const data = await getShareCount({ postId: posts._id });
      setShareCount(data.shareCount || 0);
    };

    if (posts?._id) loadShareCount();
  }, [posts?._id]);

  const handleLike = async () => {
    const data = await toggleLike({ postId: posts._id, userId });

    console.log("like:", data.liked);

    setLiked(data.liked);

    setLikeCount((prev) => (data.liked ? prev + 1 : Math.max(prev - 1, 0)));
  };

  const handleComment = async () => {
    const data = await toggleComment({ postId: posts._id, userId });

    console.log("comment:", data.commented);

    setCommentCount((prev) =>
      data.commented ? prev + 1 : Math.max(prev - 1, 0),
    );
  };

  const handleShare = async () => {
    const data = await toggleShare({ postId: posts._id, userId });

    console.log("share:", data.shared);

    setShareCount((prev) => (data.shared ? prev + 1 : Math.max(prev - 1, 0)));
  };

  return (
    <div
      className="flex flex-col justify-center items-center align-middle 
     text-black shadow-md m-auto rounded-2xl bg-white"
    >
      <div className="space-y-4">
        <div
          key={posts._id}
          className="p-2 bg-white rounded-2xl w-[550px] h-full"
        >
          <div className="flex items-center space-x-2">
            <div className="flex justify-center text-white items-center border-2 rounded-full w-11 h-10">
              {posts?.author?.avatarUrl ? (
                <img
                  src={posts.author.avatarUrl}
                  alt="avatar"
                  className="w-full h-11 rounded-full object-cover"
                />
              ) : (
                <span className="w-full h-full flex items-center justify-center text-black">
                  {posts?.author?.name?.[0]?.toUpperCase()}
                </span>
              )}
            </div>

            <div className="flex flex-col ">
              <p className="">{posts.author.name}</p>
              <p className="text-gray-500  text-xs ">
                {moment(posts.createdAt).fromNow()}
              </p>
            </div>
          </div>

          <div className="p-5 border-b border-gray-200">
            <p>{posts.content}</p>
            {posts.image && posts.image.trim() !== "" && (
              <div className="mt-3 overflow-hidden rounded-xl border border-gray-200 w-[100px]  h-[100px] shadow-sm">
                <img
                  src={`http://localhost:3003/uploads/${posts?.image}`}
                  alt="post-visual"
                  className="w-full h-auto max-h-[450px] object-cover"
                  onError={(e) => (e.target.style.display = "none")} // hide if image fails
                />
              </div>
            )}
          </div>

          <div className="flex items-center space-x-3 p-2 text-sm">
            <div className="flex items-center space-x-1">
              {liked ? (
                <FavoriteIcon
                  onClick={handleLike}
                  sx={{ fontSize: 16, cursor: "pointer" }}
                />
              ) : (
                <FavoriteBorderOutlinedIcon
                  onClick={handleLike}
                  sx={{ fontSize: 16, cursor: "pointer" }}
                />
              )}
              <p className="text-xs">Like {likeCount}</p>
            </div>
            <div className="flex items-center space-x-1">
              <button
                onClick={handleComment}
                className="flex items-center gap-1 text-gray-600"
              >
                <ChatBubbleLeftRightIcon className="w-4 h-4" />
              </button>
              <p className="text-xs">Comment {commentCount}</p>
            </div>
            <div className="flex items-center space-x-1">
              <button
                onClick={handleShare}
                className="flex items-center gap-1 text-gray-600"
              >
                <ShareIcon className="w-4 h-4" />
              </button>
              <p className="text-xs">Share{shareCount}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
