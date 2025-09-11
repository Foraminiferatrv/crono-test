import ArrowForwardIosRoundedIcon from "@mui/icons-material/ArrowForwardIosRounded";

import { Typography } from "@mui/material";
import { useEffect, useState } from "react";

import { tasks } from "mock.json";

export function PendingManualCard() {
  const [counts, setCount] = useState(0);

  useEffect(() => {
    setCount(tasks.pendingManual);
  }, []);

  return <div className="min-w-[120px] w-[180px] h-[86px] rounded-[12px] p-4 bg-[#FEF3D2]">
    <Typography fontSize="24px" fontWeight="500" color="#C69812">{counts}</Typography>

    <div className="flex items-center justify-between hover:underline cursor-pointer">
      <Typography fontSize="14px" fontWeight="500" color="#3E485B">Pending Manual</Typography>
      <ArrowForwardIosRoundedIcon className="size-4" sx={{ color: "#7A8395" }} />
    </div>
  </div>;
}