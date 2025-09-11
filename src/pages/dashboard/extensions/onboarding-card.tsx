import { Card } from "shared/components/ui/card.tsx";
import { Fragment, type HTMLAttributes } from "react";
import OnboardingSetupIcon from "assets/icons/onboarding-setup.svg";
import RunFirstTaskIcon from "assets/icons/run-first-task.svg";
import AddNewContactIcon from "assets/icons/add-new-contact.svg";
import CreateFirstSequenceIcon from "assets/icons/create-first-sequence.svg";
import AddContacts from "assets/icons/add-contacts.svg";


import { Typography } from "@mui/material";

const onboardingOptions = [
  {
    title: "Integrations Setup",
    duration: "5 min",
    icon: <OnboardingSetupIcon />,
    onClick: () => {
    },
  },
  {
    title: "Add new Contact",
    duration: "5 min",
    icon: < AddNewContactIcon />,
    onClick: () => {
    },
  },
  {
    title: "Create your first sequence",
    duration: "10 min",
    icon: <CreateFirstSequenceIcon />,
    onClick: () => {
    },
  },
  {
    title: "Add contacts to sequence",
    duration: "5 min",
    icon: <AddContacts />,
    onClick: () => {
    },
  },
  {
    title: "Run your first task",
    duration: "10 min",
    icon: <RunFirstTaskIcon />,
    onClick: () => {
    },
  },
];

export function OnboardingCard(props: HTMLAttributes<HTMLDivElement>) {
  const renderOnboardingOptions = () => onboardingOptions.map((option, index) =>
    <Fragment key={option.title}>
      <div
           className={`flex items-center justify-between w-full h-10 cursor-pointer ${index === onboardingOptions.length - 1 && "mb-6"}`}
           onClick={option.onClick}>
        <div className="flex items-center gap-4">
          {option.icon}
          <Typography fontWeight="600" fontSize="14px" color="#010E27" letterSpacing="0" lineHeight="22px">
            {option.title}
          </Typography>
        </div>

        <Typography fontWeight="400" fontSize="14px" color="#7A8395" letterSpacing="0" lineHeight="24px">
          {option.duration}
        </Typography>
      </div>

      {index !== onboardingOptions.length - 1 && <div className="h-[1px] min-h-[1px] w-full bg-[#E6E9F2]"></div>}
    </Fragment>,
  );

  return <Card {...props} className={props.className + " p-4"}>
    <div>
      <Typography className="font-semibold leading-[22px] text-[14px] ">
        Onboarding
      </Typography>
    </div>

    <div className="flex flex-col items-center mt-2 w-full gap-4 overflow-y-auto h-full">
      {renderOnboardingOptions()}
    </div>

  </Card>;
}