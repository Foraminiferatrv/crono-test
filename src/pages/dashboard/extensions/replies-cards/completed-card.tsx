import ArrowForwardIosRoundedIcon from "@mui/icons-material/ArrowForwardIosRounded";

import { Typography } from "@mui/material";
import { useEffect, useState } from "react";

import { tasks } from "mock.json";

export function CompletedCard() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(tasks.completed);
  }, []);

  return <div className="min-w-[120px] w-[180px] h-[86px] rounded-[12px] p-4 bg-[#E8F5D9] relative">
    <Typography fontSize="24px" fontWeight="500" color="#1A9D6E">{count}</Typography>

    <div className="flex items-center justify-between hover:underline cursor-pointer">
      <Typography fontSize="14px" fontWeight="500" color="#3E485B">Completed</Typography>
      <ArrowForwardIosRoundedIcon className="size-4" sx={{ color: "#7A8395" }} />
    </div>
  </div>;
}