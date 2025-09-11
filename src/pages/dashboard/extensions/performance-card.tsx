import { Card } from "shared/components/ui/card.tsx";
import type { HTMLAttributes } from "react";
import EditIcon from "assets/icons/edit.svg";

import { user } from "mock.json";

import { Typography } from "@mui/material";
import { ContactsEngagedCard } from "./performance-cards/contacts-engaged-cards.tsx";
import { CompaniesEngagedCard } from "./performance-cards/companies-engaged-cards.tsx";
import { ActivitiesCard } from "./performance-cards/activities-cards.tsx";
import { MeetingsCard } from "./performance-cards/meetings-cards.tsx";
import { DealsCard } from "./performance-cards/deals-cards.tsx";
import { PipelineCard } from "./performance-cards/pipeline-cards.tsx";

export function PerformanceCard(props: HTMLAttributes<HTMLDivElement>) {

  return (
    <Card {...props} className={props.className + " p-4"}>
      <div className="flex justify-between">
        <Typography className="font-semibold leading-[22px] text-[14px] ">
          {user.name}`s performance
        </Typography>
        <div className="flex items-center gap-[5px]">
          <a className="font-medium leading-[18px] text-[14px] text-[#0A9B94] hover:underline cursor-pointer">
            Edit KPIs
          </a>
          <EditIcon />
        </div>
      </div>

      <div className="grid mt-2.5 grid-cols-[repeat(2,minmax(100px,184px))] grid-rows-[repeat(3,71px)] gap-2 h-full">
        <ContactsEngagedCard />
        <CompaniesEngagedCard />
        <ActivitiesCard />
        <MeetingsCard />
        <DealsCard />
        <PipelineCard />
      </div>
    </Card>
  );
}