import React from "react";
import { FaEye } from "react-icons/fa";

const AdminQuickAction: React.FC = () => {
  return (
    <div className="size-full pt-3">
      <h2 className="text-base font-Sekuya">Quick Actions</h2>
      <div className="w-full h-[180px] grid grid-cols-2 gap-1 mt-3">
        <div className="bg-blue-400 px-2 py-2 rounded-xl h-[80px]">
          <span className="w-full h-[40px]">
            <FaEye size={"1.4rem"} />
          </span>
          <div className="w-full h-[50px] flex justify-between items-center">
            <h3 className="text-base font-mono font-light">Add Train</h3>
            <span className="-mt-2.5">
              <FaEye size={"1rem"} />
            </span>
          </div>
        </div>

        <div className="bg-blue-400 px-2 py-2 rounded-xl h-[80px]">
          <span className="w-full h-[40px]">
            <FaEye size={"1.4rem"} />
          </span>
          <div className="w-full h-[50px] flex justify-between items-center">
            <h3 className="text-base font-mono font-light">Create Route</h3>
            <span className="-mt-2.5">
              <FaEye size={"1rem"} />
            </span>
          </div>
        </div>

        <div className="bg-blue-400 px-2 py-2 rounded-xl h-[80px]">
          <span className="w-full h-[40px]">
            <FaEye size={"1.4rem"} />
          </span>
          <div className="w-full h-[50px] flex justify-between items-center">
            <h3 className="text-base font-mono font-light">View Bookings</h3>
            <span className="-mt-2.5">
              <FaEye size={"1rem"} />
            </span>
          </div>
        </div>

        <div className="bg-blue-400 px-2 py-2 rounded-xl h-[80px]">
          <span className="w-full h-[40px]">
            <FaEye size={"1.4rem"} />
          </span>
          <div className="w-full h-[50px] flex justify-between items-center">
            <h3 className="text-base font-mono font-light">Manage Users</h3>
            <span className="-mt-2.5">
              <FaEye size={"1rem"} />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminQuickAction;
