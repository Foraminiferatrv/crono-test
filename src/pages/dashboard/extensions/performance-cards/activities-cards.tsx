import { Card } from "shared/components/ui/card.tsx";
import { LinearProgress, linearProgressClasses, Typography } from "@mui/material";
import { performance } from "mock.json";
import CheckListIcon from "assets/icons/check-list.svg";


export function ActivitiesCard() {
  const progress = performance.activities.current / performance.activities.target * 100;

  return (
    <Card className="bg-amber-100 rounded-lg p-2">
      <Typography fontSize="12px" lineHeight="16px" fontWeight="500" color="#3E485B">Activities</Typography>
      <div className="w-full">
        <div className=" flex items-center gap-1 mt-2">
          <CheckListIcon className="size-4 [&>path]:stroke-[#8846DC]" />
          <Typography fontSize="16px" lineHeight="24px" fontWeight="500"
                      color="#AFB5BF"
          >
          <span
            className="text-[#8846DC] leading-[24px]"> {performance.activities.current}</span>/{performance.activities.target}
          </Typography>
        </div>

        <LinearProgress variant="determinate" value={progress} sx={{
          [`&.${linearProgressClasses.root}`]: {
            backgroundColor: "#FDE5F8",
            borderRadius: "99px",

          },
          [`&>.${linearProgressClasses.bar}`]: {
            backgroundColor: "#8846DC",
            borderRadius: "99px",
          },
        }} />
      </div>
    </Card>);
}