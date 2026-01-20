import React from "react";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import GroupOutlinedIcon from "@mui/icons-material/GroupOutlined";
import BookmarkBorderOutlinedIcon from "@mui/icons-material/BookmarkBorderOutlined";
import ExploreOutlinedIcon from "@mui/icons-material/ExploreOutlined";

export const LinkComponent = () => {
  return (
    <div className="w-[300px] space-y-4">
      <div className="bg-white rounded-2xl shadow p-4 space-y-4">
        <div className="flex items-center gap-2 font-semibold">
          <AutoAwesomeOutlinedIcon />
          <span>Quick Links</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 ">
            <GroupOutlinedIcon />
            <span>My Groups</span>
          </div>
          <span className="text-xs px-2 py-0.5 rounded-full">5</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 ">
            <BookmarkBorderOutlinedIcon />
            <span>Saved Posts</span>
          </div>
          <span className="text-xs  px-2 py-0.5 rounded-full">12</span>
        </div>

        <div className="flex items-center gap-3 ">
          <ExploreOutlinedIcon />
          <span>Discover</span>
        </div>
      </div>
    </div>
  );
};
