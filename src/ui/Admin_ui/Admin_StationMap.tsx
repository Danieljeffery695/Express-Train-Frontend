import React from "react";
import { FaEye } from "react-icons/fa";

const AdminStationMap: React.FC = () => {
  return (
    <div className="size-full">
      <div className="w-full h-[40px] flex items-center gap-2 px-2">
        <span className="">
          <FaEye size={"1.4rem"} />
        </span>
        <h3 className="text-xs font-Sekuya">Nearby Stations</h3>
        <p className="text-sm font-Roboto ml-auto">View all &gt;</p>
      </div>

      <div className="w-full h-[210px] px-2">
        <div className="w-full h-[140px] rounded-xl relative bg-blue-400 z-10">
          {/* Map Div */}
        </div>
        <div className="w-full h-[70px] flex items-center p-1.5 gap-2 bg-red-400 rounded-xl -mt-3">
          <span>
            <FaEye size={"1.4rem"} />
          </span>
          <div>
            <p className="text-sm font-Runtime">Your Location</p>
            <p className="text-sm font-Runtime">Georgia, USA</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminStationMap;
