import React from "react";
import { FaEye } from "react-icons/fa6";

const DashBoard_Bookings: React.FC = () => {
  return (
    <div className="size-full">
      <div className="w-full h-[60px] flex justify-between items-center">
        <div className="flex-1 flex items-center px-2 gap-1.5">
          <span>
            <FaEye size={"1.4rem"} />
          </span>
          <h2 className="text-base font-Runtime">Recent Bookings</h2>
        </div>

        <div className="flex-1 flex items-center justify-end px-2 gap-1.5">
          <p className="text-base font-Runtime">View all</p>
          <span>
            <FaEye size={"1rem"} />
          </span>
        </div>
      </div>

      <table className="w-full">
        <thead>
          <tr className="w-full h-[40px] rounded-2xl">
            <th className="rounded-tl-2xl rounded-bl-2xl bg-blue-500">
              Routes
            </th>
            <th className="bg-blue-500">Date</th>
            <th className="bg-blue-500">Train</th>
            <th className="bg-blue-500">Status</th>
            <th className="rounded-tr-2xl rounded-br-2xl bg-blue-500">
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          <tr className="w-full h-[50px] pt-2.5 relative">
            <td
              className="text-center w-[20%] border-l-2 before:size-[20px] before:rounded-[50%] before:absolute before:left-0 before:-translate-x-[50%] 
            before:content-[''] before:bg-blue-700 pl-2.5"
            >
              <p>Location &#x2712; LocationTo</p>
            </td>
            <td className="text-center w-[20%]">
              <p>Thu, Aug 21, 2025</p>
            </td>
            <td className="text-center w-[20%]">
              <p>Train 204</p>
            </td>
            <td className="text-center w-[20%]">
              <button className="w-[120px] h-[40px] rounded-3xl text-base font-Roboto bg-green-400 text-green-200">
                Confirmed
              </button>
            </td>
            <td className="text-center w-[20%]">
              <button className="w-[120px] h-[40px] rounded-3xl text-base font-Roboto bg-blue-800 text-blue-200">
                View Ticket
              </button>
            </td>
          </tr>

          <tr className="w-full h-[50px] border-t-2 border-t-gray-500 pt-2.5 relative">
            <td
              className="text-center w-[20%] border-l-2 before:size-[20px] before:rounded-[50%] before:absolute before:left-0 before:-translate-x-[50%] 
            before:content-[''] before:bg-green-700 pl-2.5"
            >
              <p>Location &#x2712; LocationTo</p>
            </td>
            <td className="text-center w-[20%]">
              <p>Mon, Aug 11, 2025</p>
            </td>
            <td className="text-center w-[20%]">
              <p>Train 107</p>
            </td>
            <td className="text-center w-[20%]">
              <button className="w-[120px] h-[40px] rounded-3xl text-base font-Roboto bg-purple-500 text-purple-200">
                Completed
              </button>
            </td>
            <td className="text-center w-[20%]">
              <button className="w-[120px] h-[40px] rounded-3xl text-base font-Roboto bg-blue-800 text-blue-200">
                View Ticket
              </button>
            </td>
          </tr>

          <tr className="w-full h-[50px] border-t-2 border-t-gray-500 pt-2.5 relative">
            <td
              className="text-center w-[20%] border-l-2 before:size-[20px] before:rounded-[50%] before:absolute before:left-0 before:-translate-x-[50%] 
            before:content-[''] before:bg-blue-700 pl-2.5"
            >
              <p>Location &#x2712; LocationTo</p>
            </td>
            <td className="text-center w-[20%]">
              <p>Sun, Aug 3, 2025</p>
            </td>
            <td className="text-center w-[20%]">
              <p>Train 018</p>
            </td>
            <td className="text-center w-[20%]">
              <button className="w-[120px] h-[40px] rounded-3xl text-base font-Roboto bg-purple-500 text-purple-200">
                Completed
              </button>
            </td>
            <td className="text-center w-[20%]">
              <button className="w-[120px] h-[40px] rounded-3xl text-base font-Roboto bg-blue-800 text-blue-200">
                View Ticket
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default DashBoard_Bookings;
