import React from "react";
import { FaEye } from "react-icons/fa";

const AdminRevenueOverview: React.FC = () => {
  return (
    <div className="size-full">
      <div className="w-full h-[60px] flex items-center justify-between px-2.5">
        <h3 className="text-lg font-Runtime">Revenue</h3>
        <div className="w-[125px] h-[40px] rounded-xl border-2 border-blue-300 p-2">
          <div className="size-full flex items-center gap-2 justify-center">
            <span className="text-sm font-Roboto font-light ">Last 7 days</span>
            <span className="">
              <FaEye />
            </span>
          </div>
        </div>
      </div>

      <div className="w-full h-full p-1">
        <div className="w-full h-[60px] flex items-center gap-2 px-1 border-b-2 border-b-gray-200">
          <span className="bg-red-400 size-[40px] rounded-[50%] flex items-center justify-center flex-none">
            <FaEye />
          </span>

          <div className="w-full px-1.5">
            <h3 className="text-base font-Roboto">Online Payments</h3>
            <div className="w-full flex items-center justify-between">
              <h1 className="text-sm font-SairaStencil">$9,240,000</h1>
              <span className="text-sm font-SairaStencil">74%</span>
            </div>
          </div>
        </div>

        <div className="w-full h-[60px] flex items-center gap-2 px-1 border-b-2 border-b-gray-200">
          <span className="bg-red-400 size-[40px] rounded-[50%] flex items-center justify-center flex-none">
            <FaEye />
          </span>

          <div className="w-full px-1.5">
            <h3 className="text-base font-Roboto">Bank Transfer</h3>
            <div className="w-full flex items-center justify-between">
              <h1 className="text-sm font-SairaStencil">$2,180,000</h1>
              <span className="text-sm font-SairaStencil">17%</span>
            </div>
          </div>
        </div>

        <div className="w-full flex items-center">
          <div>
            <div className="w-full h-[60px] flex items-center gap-2 px-1 border-b-2 border-b-gray-200">
              <span className="bg-red-400 size-[40px] rounded-[50%] flex items-center justify-center flex-none">
                <FaEye />
              </span>

              <div className="w-full px-1.5">
                <h3 className="text-base font-Roboto">Cash Payments</h3>
                <div className="w-full flex items-center justify-between">
                  <h1 className="text-sm font-SairaStencil">$1,060,000</h1>
                  <span className="text-sm font-SairaStencil">9%</span>
                </div>
              </div>
            </div>

            <div className="w-full h-[60px] flex items-center gap-2 px-1">
              <span className="bg-red-400 size-[40px] rounded-[50%] flex items-center justify-center flex-none">
                <FaEye />
              </span>

              <div className="w-full px-1.5">
                <h3 className="text-base font-Roboto">Other Payments</h3>
                <div className="w-full flex items-center justify-between">
                  <h1 className="text-sm font-SairaStencil">1,000,000</h1>
                  <span className="text-sm font-SairaStencil">90%</span>
                </div>
              </div>
            </div>
          </div>

          <div className="size-[114px] rounded-[50%] bg-red-400 flex-none"></div>
        </div>
      </div>
    </div>
  );
};

export default AdminRevenueOverview;
