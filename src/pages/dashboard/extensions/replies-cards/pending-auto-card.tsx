import ArrowForwardIosRoundedIcon from "@mui/icons-material/ArrowForwardIosRounded";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";

import { Typography } from "@mui/material";
import { useEffect, useState } from "react";

import { tasks } from "mock.json";

export function PendingAutoCard() {
  const [count, setCount] = useState(0);
  const [errors, setErrors] = useState(0);

  useEffect(() => {
    setCount(tasks.pendingAuto.count);
    setErrors(tasks.pendingAuto.errors);
  }, []);

  return <div className="min-w-[120px] w-[180px] h-[86px] rounded-[12px] p-4 bg-[#EAF1FB] relative">
    <Typography fontSize="24px" fontWeight="500" color="#3B85E8">{count}</Typography>
    <div className=" h-6 absolute right-[9px] top-2 rounded-full px-2 gap-1.5 bg-white flex items-center justify-center">
      <Typography fontSize="12px" fontWeight="500" color="#ED4C5E">
        {errors} error
      </Typography>
      <WarningAmberRoundedIcon sx={{ width: 16, height: 16, color: "#ED4C5E" }} />
    </div>

    <div className="flex items-center justify-between hover:underline cursor-pointer">
      <Typography fontSize="14px" fontWeight="500" color="#3E485B">Pending Auto</Typography>
      <ArrowForwardIosRoundedIcon className="size-4" sx={{ color: "#7A8395" }} />
    </div>
  </div>;
}