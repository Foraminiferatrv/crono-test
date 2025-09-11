import { Card } from "shared/components/ui/card.tsx";
import { LinearProgress, linearProgressClasses, Typography } from "@mui/material";
import { performance } from "mock.json";
import WorkIcon from "assets/icons/work.svg";


export function CompaniesEngagedCard() {
  const progress = performance.companiesEngaged.current / performance.companiesEngaged.target * 100;

  return (
    <Card className="bg-amber-100 rounded-lg p-2">
      <Typography fontSize="12px" lineHeight="16px" fontWeight="500" color="#3E485B">Companies engaged</Typography>
      <div className="w-full">
        <div className=" flex items-center gap-1 mt-2">
          <WorkIcon />
          <Typography fontSize="16px" lineHeight="24px" fontWeight="500"
                      color="#AFB5BF"
          >
          <span
            className="text-[#3B58DB] leading-[24px]"> {performance.companiesEngaged.current}</span>/{performance.companiesEngaged.target}
          </Typography>
        </div>

        <LinearProgress variant="determinate" value={progress} sx={{
          [`&.${linearProgressClasses.root}`]: {
            backgroundColor: "#EAF3FB",
            borderRadius: "99px",

          },
          [`&>.${linearProgressClasses.bar}`]: {
            backgroundColor: "#3B58DB",
            borderRadius: "99px",
          },
        }} />
      </div>
    </Card>);
}