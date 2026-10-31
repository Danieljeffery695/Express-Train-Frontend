import React from "react";
import { FaEye } from "react-icons/fa";

const AdminNotifications: React.FC = () => {
  return (
    <div className="size-full">
      <div className="w-full h-[40px] flex items-center justify-between">
        <div className="flex-1 flex items-center px-1">
          <span className="w-[30px] h-full">
            <FaEye size={"1.2rem"} />
          </span>
          <h2 className="text-lg font-Roboto">Notifications</h2>
        </div>
        <div className="flex-1 flex items-center justify-end">
          <span className="w-[70px] h-full flex justify-between text-xs font-Playfair">
            View all <FaEye size={"1rem"} />
          </span>
        </div>
      </div>

      <div className="w-full h-full flex flex-col">
        <div className="w-full h-[50px] flex gap-1">
          <span className="size-[40px] flex-none rounded-[50%] flex items-center justify-center bg-red-300">
            <FaEye size={"1.1rem"} />
          </span>
          <div className="flex-3">
            <h3 className="text-lg font-SairaStencil line-clamp-1">
              New booking recieved
            </h3>
            <p className="text-xs font-Runtime line-clamp-1">
              New york &gt; Deli
            </p>
          </div>
          <span className="flex-1 text-sm font-Playfair text-right">
            2m ago
          </span>
        </div>

        <div className="w-full h-[50px] flex gap-1">
          <span className="size-[40px] flex-none rounded-[50%] flex items-center justify-center bg-red-300">
            <FaEye size={"1.1rem"} />
          </span>
          <div className="flex-3">
            <h3 className="text-lg font-SairaStencil line-clamp-1">
              New User Registration
            </h3>
            <p className="text-xs font-Runtime line-clamp-1">
              emmafrost@gmail.com
            </p>
          </div>
          <span className="flex-1 text-sm font-Playfair text-right">
            15m ago
          </span>
        </div>

        <div className="w-full h-[50px] flex gap-1">
          <span className="size-[40px] flex-none rounded-[50%] flex items-center justify-center bg-red-300">
            <FaEye size={"1.1rem"} />
          </span>
          <div className="flex-3">
            <h3 className="text-lg font-SairaStencil line-clamp-1">
              Train 204 delayed
            </h3>
            <p className="text-xs font-Runtime line-clamp-1">
              Departure time changed to 09:45
            </p>
          </div>
          <span className="flex-1 text-sm font-Playfair text-right">
            32m ago
          </span>
        </div>

        <div className="w-full h-[50px] flex gap-1">
          <span className="size-[40px] flex-none rounded-[50%] flex items-center justify-center bg-red-300">
            <FaEye size={"1.1rem"} />
          </span>
          <div className="flex-3">
            <h3 className="text-lg font-SairaStencil line-clamp-1">
              New Route Added
            </h3>
            <p className="text-xs font-Runtime line-clamp-1">
              Indiana &gt; Georgia
            </p>
          </div>
          <span className="flex-1 text-sm font-Playfair text-right">
            1h ago
          </span>
        </div>

        <div className="w-full h-[50px] flex gap-1">
          <span className="size-[40px] flex-none rounded-[50%] flex items-center justify-center bg-red-300">
            <FaEye size={"1.1rem"} />
          </span>
          <div className="flex-3">
            <h3 className="text-lg font-SairaStencil line-clamp-1">
              Payment Failed
            </h3>
            <p className="text-xs font-Runtime line-clamp-1">
              Booking #RB-4587
            </p>
          </div>
          <span className="flex-1 text-sm font-Playfair text-right">
            2h ago
          </span>
        </div>
      </div>
    </div>
  );
};

export default AdminNotifications;
