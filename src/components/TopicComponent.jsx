import React from "react";
import TrendingUpOutlinedIcon from "@mui/icons-material/TrendingUpOutlined";

export const TopicComponent = () => {
  const topics = [
    { tag: "WebDevelopment", posts: 234, rank: 1 },
    { tag: "React", posts: 234, rank: 2 },
    { tag: "Design", posts: 234, rank: 3 },
    { tag: "JavaScript", posts: 234, rank: 4 },
  ];
  return (
    <div>
      <div className="bg-white rounded-2xl shadow p-4 space-y-4">
        <div className="flex items-center gap-2 font-semibold">
          <TrendingUpOutlinedIcon />
          <span>Trending Topics</span>
        </div>

        {topics.map((topic, index) => (
          <div key={index} className="flex justify-between items-start">
            <div>
              <p className="font-bold"># {topic.tag}</p>
              <p className="text-xs text-gray-500">{topic.posts} posts</p>
            </div>
            <span className="text-xs text-gray-400">#{topic.rank}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
