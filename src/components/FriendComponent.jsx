import React from "react";
import PeopleOutlineIcon from "@mui/icons-material/PeopleOutline";
import { EventComponent } from "./EventComponent";

export const FriendComponent = () => {
  const friends = [
    { name: "Sarah Chen", mutual: 1 },
    { name: "Alex Kumar", mutual: 1 },
    { name: "Jordan Lee", mutual: 1 },
    { name: "Maya Patel", mutual: 1 },
  ];
  return (
    <div className="w-[300px] space-y-4">
      <div className="bg-white rounded-2xl shadow p-4 space-y-4  ">
        <div className="flex items-center gap-2 font-semibold">
          <PeopleOutlineIcon />
          <span>Suggested Friends</span>
        </div>

        {friends.map((friend, index) => (
          <div key={index} className="flex items-center">
            <div className="flex items-center gap-4 ">
              <div className="flex  items-center justify-center pt-2 bg-black text-white rounded-3xl border w-11 h-11 ">
                <p>{friend.name[0].toUpperCase()}</p>
              </div>

              <div>
                <p className="font-medium">{friend.name}</p>
                <p className="text-xs text-gray-500">
                  {friend.mutual} mutual friends
                </p>
              </div>
            </div>
          </div>
        ))}

        <p className="text-sm text-center text-gray-500">See all suggestions</p>
      </div>
    </div>
  );
};
