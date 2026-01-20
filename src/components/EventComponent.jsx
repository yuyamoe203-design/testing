import React from "react";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
export const EventComponent = () => {
  const events = [
    { title: "Tech Meetup", date: "Jan 15", count: 24 },
    { title: "Design Workshop", date: "Jan 15", count: 24 },
    { title: "Code Sprint", date: "Jan 15", count: 24 },
  ];
  return (
    <div>
      <div className="bg-white rounded-2xl shadow p-4 space-y-4">
        <div className="flex items-center gap-2 font-semibold">
          <CalendarMonthOutlinedIcon />
          <span>Upcoming Events</span>
        </div>

        {events.map((event, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center">
                <CalendarMonthOutlinedIcon fontSize="small" />
              </div>

              <div>
                <p className="font-medium">{event.title}</p>
                <p className="text-xs text-gray-500">{event.date}</p>
              </div>
            </div>

            <span className="text-xs  px-2 py-1 rounded-full">
              {event.count}
            </span>
          </div>
        ))}
      </div>
      ;
    </div>
  );
};
