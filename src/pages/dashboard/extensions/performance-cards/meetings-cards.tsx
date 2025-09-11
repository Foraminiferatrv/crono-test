import { Card } from "shared/components/ui/card.tsx";
import { LinearProgress, linearProgressClasses, Typography } from "@mui/material";
import { performance } from "mock.json";
import VideoIcon from "assets/icons/video.svg";


export function MeetingsCard() {
  const progress = performance.meetings.current / performance.meetings.target * 100;

  return (
    <Card className="bg-amber-100 rounded-lg p-2">
      <Typography fontSize="12px" lineHeight="16px" fontWeight="500" color="#3E485B">Meetings</Typography>
      <div className="w-full">
        <div className=" flex items-center gap-1 mt-2">
          <VideoIcon />
          <Typography fontSize="16px" lineHeight="24px" fontWeight="500"
                      color="#AFB5BF"
          >
          <span
            className="text-[#E2AD13] leading-[24px]"> {performance.meetings.current}</span>/{performance.meetings.target}
          </Typography>
        </div>

        <LinearProgress variant="determinate" value={progress} sx={{
          [`&.${linearProgressClasses.root}`]: {
            backgroundColor: "#FEF3D2",
            borderRadius: "99px",

          },
          [`&>.${linearProgressClasses.bar}`]: {
            backgroundColor: "#E2AD13",
            borderRadius: "99px",
          },
        }} />
      </div>
    </Card>);
}