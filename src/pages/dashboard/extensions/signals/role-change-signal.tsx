import { type RoleChangeSignal, type Signal as SignalModel, SignalType } from "models/signals.ts";

import { Badge, badgeClasses, Button, Popover, popoverClasses, Typography } from "@mui/material";
import { useState } from "react";
import { SignalsActionPopover } from "./signals-action-popover.tsx";

type Props = {
  signal: RoleChangeSignal;
  onCompleteSignal: (signal: SignalModel) => void;
  onDeleteSignal: (signal: SignalModel) => void;
};

export function RoleChangeSignal({ signal, onCompleteSignal, onDeleteSignal }: Props) {
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);

  const handlePopoverOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handlePopoverClose = () => {
    setAnchorEl(null);
  };

  const handleCompleteSignal = () => {
    onCompleteSignal(signal);
    handlePopoverClose();
  };

  const handleDeleteSignal = () => {
    onDeleteSignal(signal);
    handlePopoverClose();
  };

  const open = Boolean(anchorEl);


  const renderType = () => {
    if (signal.type === SignalType.role_change) return <Typography className="text-[#8846DC] leading-[16px] text-[12px] font-medium">
      Role change
    </Typography>;

    if (signal.type === SignalType.company_change) return <Typography className="text-[#3B85E8] leading-[16px] text-[12px] font-medium">
      Company change
    </Typography>;

  };

  return <div className="flex items-center justify-between gap-4 w-full min-h-10 last:mb-[50px]">
    <div className="flex items-center gap-4">
      <Badge color="secondary" variant="dot" overlap="circular" anchorOrigin={{ vertical: "top", horizontal: "left" }} sx={{
        [`& .${badgeClasses.badge}`]: {
          border: "1px solid #fff",
        },
      }}>
        <img src={signal.img} alt="signal"
             className="w-8 h-8 shrink-0 rounded-full bg-white border-1 border-[#D5E0F0] min-w-2" />
      </Badge>

      <div className="flex flex-col gap-1">
        <Typography className="font-medium leading-[22px] text-[14px] text-[#010E27] overflow-ellipsis overflow-hidden">
        <span className="font-semibold leading-[22px] text-[14px] text-[#010E27]">
          {signal.name + " "}
        </span>
          {signal.description}
        </Typography>
        <div className="flex items-center gap-2">
          {renderType()}
          {signal.inSequence && <Typography className="text-[#0A9B94] leading-[12px] text-[10px] font-medium rounded-full bg-[#E9F8F8] py-0.5 px-1">
            In sequence
          </Typography>}
        </div>
      </div>
    </div>

    <div className="flex items-center gap-4 pr-1.5">
      <Typography className="text-[#7A8395] leading-[14px] text-[11px] font-medium">
        {signal.date}
      </Typography>

      <Button onClick={handlePopoverOpen} variant="contained"
              className="rounded-full min-w-[90px] h-8 bg-[#1EBAB2] capitalize text-[14px] leading-[18px] shadow-none hover:bg-[#0A9B94]">Action</Button>
    </div>

    <Popover
      open={open}
      anchorEl={anchorEl}
      onClose={handlePopoverClose}
      sx={{
        [`& .${popoverClasses.paper}`]: {
          borderRadius: "16px",
          boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.1)",
          transform: "translate(-126px, 9px) !important",
        },
      }}

      anchorOrigin={{
        vertical: "bottom",
        horizontal: "left",
      }}>

      <SignalsActionPopover handleCompleteSignal={handleCompleteSignal} handleDeleteSignal={handleDeleteSignal} />
    </Popover>
  </div>;
}