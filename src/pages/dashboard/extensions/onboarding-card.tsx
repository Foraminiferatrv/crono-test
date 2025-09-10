import { Card } from "shared/components/ui/card.tsx";
import type { HTMLAttributes } from "react";
import OnboardingSetupIcon from "assets/icons/onboarding-setup.svg";

import { Typography } from "@mui/material";
import { OverdueCard } from "./replies-cards/overdue-card.tsx";
import { PendingManualCard } from "./replies-cards/pending-manual-card.tsx";
import { PendingAutoCard } from "./replies-cards/pending-auto-card.tsx";
import { CompletedCard } from "./replies-cards/completed-card.tsx";

export function OnboardingCard(props: HTMLAttributes<HTMLDivElement>) {


  return <Card {...props} className={props.className + " p-4"}>
    <div>
      <Typography className="font-semibold leading-[22px] text-[14px] ">
        Onboarding
      </Typography>
    </div>

    <div className="flex justify-between items-center mt-2 w-full">
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center gap-4">
          <OnboardingSetupIcon />
          <Typography>
            Integrations Setup
          </Typography>
        </div>

        <Typography>
          5 min
        </Typography>
      </div>
    </div>

  </Card>;
}