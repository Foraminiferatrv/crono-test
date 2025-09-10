import { Card } from "shared/components/ui/card.tsx";
import type { HTMLAttributes } from "react";

import userData from "mock.json";
import { Typography } from "@mui/material";

export function GreetingCard(props: HTMLAttributes<HTMLDivElement>) {

  return <Card {...props} className={props.className + " py-[24px] px-[32px]"}>
    <Typography variant="h5" className="font-bold">
      Welcome {userData.user.name},
    </Typography>
    <Typography className="text-[#7A8395] text-[14px] mt-[8px]">
      Here’s your performance overview where you can track your daily and monthly KPIs
    </Typography>

  </Card>;
}