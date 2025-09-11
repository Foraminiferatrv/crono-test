import { Button } from "@mui/material";
import CheckIcon from "assets/icons/check.svg";
import DeleteIcon from "assets/icons/delete.svg";

type Props = {
  handleCompleteSignal: () => void;
  handleDeleteSignal: () => void;
}

export function SignalsActionPopover({ handleCompleteSignal, handleDeleteSignal }: Props) {
  return <div className="p-2 border-1 border-[#E6E9F2] rounded-2xl flex flex-col gap-0">
    <Button
      onClick={() => handleCompleteSignal()}
      className="w-[200px] rounded-lg p-2 text-[#010E27] hover:bg-[#E9F8F8] hover:text-[#0A9B94] hover:[&>svg>path]:stroke-[#0A9B94] flex justify-between items-center capitalize">Complete <CheckIcon /></Button>
    <Button
      onClick={() => handleDeleteSignal()}
      className="w-[200px] rounded-lg p-2 text-[#010E27] hover:bg-[#FFE9E9] hover:text-[#ED4C5E] hover:[&>svg>path]:stroke-[#ED4C5E] flex justify-between items-center capitalize"
    >Delete <DeleteIcon /></Button>
  </div>
    ;
}