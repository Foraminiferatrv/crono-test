import { Card } from "shared/components/ui/card.tsx";
import type { HTMLAttributes } from "react";
import ArrowForwardIosRoundedIcon from "@mui/icons-material/ArrowForwardIosRounded";
import InboxIcon from "assets/icons/inbox.svg";


import { inbox } from "mock.json";

import { Typography } from "@mui/material";

export function RepliesCard(props: HTMLAttributes<HTMLDivElement>) {

  function renderCompanies() {
    return inbox.slice(0, 4).map(company => {
      return <img key={company.id} src={company.img} alt="company logo"
                  className="w-8 h-8 shrink-0 rounded-full overflow-hidden bg-white border-1 border-[#D5E0F0] min-w-2 -ml-[8px] left-0 [&:last-child]:border-none" />;

    });
  }

  return <Card {...props} className={props.className + " p-4"}>
    <div className="flex justify-between">
      <Typography className="font-semibold leading-[22px] text-[14px] ">
        Replies
      </Typography>
      <a className="font-semibold leading-[18px] text-[14px] text-[#0A9B94] hover:underline cursor-pointer">
        Open inbox
        <ArrowForwardIosRoundedIcon fontSize="inherit" className="ml-[5px]" />
      </a>
    </div>

    <div className="w-full h-20 mt-2 rounded-[12px] p-4 bg-[#E9F8F8] flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div
          className="size-12 rounded-full bg-[#CEEDED] flex items-center justify-center [&>svg>path]:stroke-[#0A9B94] [&>svg>rect]:stroke-[#0A9B94]">
          <InboxIcon />
        </div>
        <Typography fontSize="36px" fontWeight="500" sx={{ color: "#3E485B" }}>{inbox.length}</Typography>
      </div>

      <div className="flex">
        {renderCompanies()}
      </div>
    </div>

  </Card>;
}