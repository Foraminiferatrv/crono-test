import { Card } from "shared/components/ui/card.tsx";

import { Fragment, type HTMLAttributes, useEffect, useState } from "react";

import { Typography, Badge } from "@mui/material";
import { type Signal as SignalModel, SignalType, type RoleChangeSignal as RoleChangeSignalModel, type PageViewSignal } from "models/signals.ts";

import { signals as signalsMockData } from "mock.json";
import { RoleChangeSignal } from "./role-change-signal.tsx";
import { ViewSignal } from "./view-signal.tsx";


export function SignalsCard(props: HTMLAttributes<HTMLDivElement>) {
  const [signals, setSignals] = useState<SignalModel[]>([]);

  useEffect(() => {
    //Mock data
    setSignals(signalsMockData as unknown as SignalModel[]);
  }, []);

  const handleCompleteSignal = (signal: SignalModel) => {
    setSignals(signals.filter(s => s.id !== signal.id));
  };

  const handleDeleteSignal = (signal: SignalModel) => {
    setSignals(signals.filter(s => s.id !== signal.id));
  };

  const renderSignals = () => signals.map((signal, index) => {
    if (signal.type === SignalType.role_change || signal.type === SignalType.company_change) return (
      <Fragment key={signal.id}>
        <RoleChangeSignal key={signal.id}
                          signal={signal as RoleChangeSignalModel}
                          onCompleteSignal={handleCompleteSignal}
                          onDeleteSignal={handleDeleteSignal} />
        {index !== signals.length - 1 && <div className="h-[1px] min-h-[1px] w-full bg-[#E6E9F2]"></div>}
      </Fragment>);

    if (signal.type === SignalType.page_view) return (
      <Fragment key={signal.id}>
        <ViewSignal
          key={signal.id}
          signal={signal as PageViewSignal}
          onCompleteSignal={handleCompleteSignal}
          onDeleteSignal={handleDeleteSignal} />
        {index !== signals.length - 1 && <div className="h-[1px] min-h-[1px] w-full bg-[#E6E9F2]"></div>}
      </Fragment>);
  });


  return <Card {...props} className={props.className + " p-4"}>
    <div className="flex items-center gap-4">
      <Typography className="font-semibold leading-[22px] text-[14px] ">
        Signals
      </Typography>
      <Badge badgeContent={signals.length} color="secondary" />
    </div>
    <Typography className="text-[#7A8395] text 14px leading-[24px] font-normal mt-1">
      Never miss a single opportunity: check out your top signals from your 1st-degree LinkedIn connections.
    </Typography>

    <div className="flex flex-col items-center pt-2 w-full gap-4 overflow-y-auto h-full">
      {renderSignals()}
    </div>

  </Card>;
}