import { Card } from "shared/components/ui/card.tsx";
import type { HTMLAttributes } from "react";

import { Typography } from "@mui/material";
import { OverdueCard } from "./replies-cards/overdue-card.tsx";
import { PendingManualCard } from "./replies-cards/pending-manual-card.tsx";
import { PendingAutoCard } from "./replies-cards/pending-auto-card.tsx";
import { CompletedCard } from "./replies-cards/completed-card.tsx";

export function TasksCard(props: HTMLAttributes<HTMLDivElement>) {


  return <Card {...props} className={props.className + " p-4"}>
    <div className="flex justify-between">
      <Typography className="font-semibold leading-[22px] text-[14px] ">
        Today’s tasks
      </Typography>
    </div>

    <div className="flex justify-between items-center mt-2 max-w-[768px] m-auto">
      <OverdueCard />
      <div className="h-20  w-[1px] bg-[#E6E9F2]"></div>
      <PendingManualCard />
      <PendingAutoCard />
      <div className="h-20  w-[1px] bg-[#E6E9F2]"></div>
      <CompletedCard />
    </div>

  </Card>;
}