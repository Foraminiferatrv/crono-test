import { Card } from "shared/components/ui/card.tsx";
import { IconButton, LinearProgress, linearProgressClasses, Tooltip, Typography } from "@mui/material";
import { performance } from "mock.json";
import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded";
import InfoOutlineRoundedIcon from "@mui/icons-material/InfoOutlineRounded";

export function ContactsEngagedCard() {
  const TOOLTIP_TEXT = "Contacts who have at least one logged activity within the current month";
  const progress = performance.contactsEngaged.current / performance.contactsEngaged.target * 100;

  return (
    <Card className="bg-amber-100 rounded-lg p-2 relative">
      <Tooltip arrow title={TOOLTIP_TEXT}>
        <IconButton size="small" sx={{ color: "#7A8395", position: "absolute", right: 8, top: 7, padding: 0 }}>
          <InfoOutlineRoundedIcon sx={{ width: 16, height: 16 }} />
        </IconButton>
      </Tooltip>

      <Typography fontSize="12px" lineHeight="16px" fontWeight="500" color="#3E485B">Contacts engaged</Typography>
      <div className="w-full ">
        <Typography fontSize="16px" lineHeight="24px" fontWeight="500"
                    color="#AFB5BF"
                    sx={{ marginTop: "8px" }}
        >
          <span
            className="text-[#3B85E8] leading-[24px]"><PersonOutlineRoundedIcon
            sx={{
              marginBottom: "4px",
              marginLeft: "-4px",
              height: "20px",
            }} /> {performance.contactsEngaged.current}</span>/{performance.contactsEngaged.target}
        </Typography>

        <LinearProgress variant="determinate" value={progress} sx={{
          [`&.${linearProgressClasses.root}`]: {
            backgroundColor: "#EAF3FB",
            borderRadius: "99px",

          },
          [`&>.${linearProgressClasses.bar}`]: {
            backgroundColor: "#3B85E8",
            borderRadius: "99px",
          },
        }} />
      </div>
    </Card>);
}