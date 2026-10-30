import React from "react";
import { FaEye } from "react-icons/fa";

const AdminBookingOverview: React.FC = () => {
  return (
    <div className="size-full">
      <div className="w-full h-[60px] flex items-center justify-between px-2.5">
        <h3 className="text-lg font-Runtime">Booking Overview</h3>
        <div className="w-[125px] h-[40px] rounded-xl border-2 border-blue-300 p-2">
          <div className="size-full flex items-center gap-2 justify-center">
            <span className="text-sm font-Roboto font-light bg-red-400">
              Last 7 days
            </span>
            <span className="">
              <FaEye />
            </span>
          </div>
        </div>
      </div>
      <div className="w-fulll h-[40px] flex justify-end gap-2.5">
        <div className="w-[160px] h-[40px] flex items-center justify-center gap-2">
          <span className="size-[20px] rounded-[50%] bg-blue-500"></span>
          <h2 className="text-lg font-Cafillen">Total Bookings</h2>
        </div>

        <div className="w-[160px] h-[40px] flex items-center justify-center gap-2">
          <span className="size-[20px] rounded-[50%] bg-green-500"></span>
          <h2 className="text-lg font-Cafillen">Completed</h2>
        </div>
      </div>

      <div className="w-full h-[200px] bg-blue-400">
        {/* Charts goes here */}
      </div>
    </div>
  );
};

export default AdminBookingOverview;
