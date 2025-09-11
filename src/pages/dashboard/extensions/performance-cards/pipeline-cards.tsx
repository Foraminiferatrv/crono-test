import { Card } from "shared/components/ui/card.tsx";
import { LinearProgress, linearProgressClasses, Typography } from "@mui/material";
import { performance } from "mock.json";
import { numify } from "numify";


export function PipelineCard() {
  const progress = performance.pipeline.current / performance.pipeline.target * 100;

  return (
    <Card className="bg-amber-100 rounded-lg p-2">
      <Typography fontSize="12px" lineHeight="16px" fontWeight="500" color="#3E485B">Pipeline</Typography>
      <div className="w-full">
        <div className=" flex items-center gap-1 mt-2">

          <Typography fontSize="16px" lineHeight="24px" fontWeight="500"
                      color="#AFB5BF"
          >
          <span
            className="text-[#1A9D6E] leading-[24px]">€{numify(performance.pipeline.current)}</span>/{numify(performance.pipeline.target)}
          </Typography>
        </div>

        <LinearProgress variant="determinate" value={progress} sx={{
          [`&.${linearProgressClasses.root}`]: {
            backgroundColor: "#E9F8F8",
            borderRadius: "99px",

          },
          [`&>.${linearProgressClasses.bar}`]: {
            backgroundColor: "#1A9D6E",
            borderRadius: "99px",
          },
        }} />
      </div>
    </Card>);
}