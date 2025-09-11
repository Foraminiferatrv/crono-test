import ArrowForwardIosRoundedIcon from "@mui/icons-material/ArrowForwardIosRounded";

import { Typography } from "@mui/material";
import { useEffect, useState } from "react";

import { tasks } from "mock.json";

export function OverdueCard() {
  const [counts, setCount] = useState(0);

  useEffect(() => {
    setCount(tasks.overdue);
  }, []);

  return <div className="min-w-[120px] w-[180px] h-[86px] rounded-[12px] p-4 bg-[#FFE9E9]">
    <Typography fontSize="24px" fontWeight="500" color="#ED4C5E">{counts}</Typography>

    <div className="flex items-center justify-between hover:underline cursor-pointer">
      <Typography fontSize="14px" fontWeight="500" color="#3E485B">Overdue</Typography>
      <ArrowForwardIosRoundedIcon className="size-4" sx={{ color: "#7A8395" }} />
    </div>
  </div>;
}