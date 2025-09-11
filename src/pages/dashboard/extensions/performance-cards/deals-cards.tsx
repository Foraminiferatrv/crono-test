import { Card } from "shared/components/ui/card.tsx";
import { LinearProgress, linearProgressClasses, Typography } from "@mui/material";
import { performance } from "mock.json";
import CheckListIcon from "assets/icons/check-list.svg";


export function DealsCard() {
  const progress = performance.deals.current / performance.deals.target * 100;

  return (
    <Card className="bg-amber-100 rounded-lg p-2">
      <Typography fontSize="12px" lineHeight="16px" fontWeight="500" color="#3E485B">Deals</Typography>
      <div className="w-full">
        <div className=" flex items-center gap-1 mt-2">
          <CheckListIcon className="size-4 [&>path]:stroke-[#E769CB]" />
          <Typography fontSize="16px" lineHeight="24px" fontWeight="500"
                      color="#AFB5BF"
          >
          <span
            className="text-[#E769CB] leading-[24px]"> {performance.deals.current}</span>/{performance.deals.target}
          </Typography>
        </div>

        <LinearProgress variant="determinate" value={progress} sx={{
          [`&.${linearProgressClasses.root}`]: {
            backgroundColor: "#FDE5F8",
            borderRadius: "99px",

          },
          [`&>.${linearProgressClasses.bar}`]: {
            backgroundColor: "#E769CB",
            borderRadius: "99px",
          },
        }} />
      </div>
    </Card>);
}