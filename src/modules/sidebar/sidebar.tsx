import logo from "assets/images/logo.png";
import avatarPlaceholder from "assets/images/avatar-placeholder.png";
import { Avatar, IconButton, Skeleton, Typography } from "@mui/material";
import KeyboardDoubleArrowLeftRoundedIcon from "@mui/icons-material/KeyboardDoubleArrowLeftRounded";
import KeyboardDoubleArrowRightRoundedIcon from "@mui/icons-material/KeyboardDoubleArrowRightRounded";
import { useEffect, useState } from "react";
import { Nav } from "./extensions/nav/nav.tsx";

import { user as userMockData, inbox } from "mock.json";

type User = {
  name: string;
  surname: string;
  role: string;
  avatar?: string;
}

export function Sidebar() {
  const [isOpen, setOpen] = useState(true);
  const [userData, setUserData] = useState<User | null>(null);

  useEffect(() => {
    //future api call
    setUserData(userMockData);
  }, []);

  function toggleSidebar() {
    setOpen((prev) => !prev);
  }

  return <aside
    className={`h-full ${isOpen ? "width-[192px] min-w-[192px]" : "max-w-[60px]"} overflow-y-auto overflow-x-hidden bg-white border-r-1 border-[#E6E9F2] relative transition duration-300 ease-in-out `}>
    <div className={"w-fill  flex justify-between items-center py-[22px] pr-[8px] pl-[16px]"}>
      {isOpen && <img src={logo} alt="Crono logo" />}
      {isOpen ? (
        <IconButton className={"size-6 bg-[#F5F7F9]"} onClick={toggleSidebar}>
          <KeyboardDoubleArrowLeftRoundedIcon className={"size-[16px]"} />
        </IconButton>) : (
        <IconButton className={"size-6 bg-[#F5F7F9]"} onClick={toggleSidebar}>
          <KeyboardDoubleArrowRightRoundedIcon className={"size-[16px]"} />
        </IconButton>)}

    </div>

    <Nav isSidebarOpen={isOpen} inboxCount={inbox.length} />

    <div
      className={` ${isOpen ? "min-width-[192px] w-[192px]" : "w-[55px]"} z-20 flex px-3 py-1 items-center gap-2 fixed bottom-0  bg-white border-r-1 border-[#E6E9F2]`}>
      {userData ? (
        <>
          <Avatar src={userData.avatar || avatarPlaceholder} alt="Avatar" sx={{ width: 32, height: 32 }} />
          <div className={!isOpen ? "hidden" : ""}>
            <Typography color={"#010E27"} className={"font-normal text-[14px] leading-[24px] tracking-normal"}>{userData.name} {userData.surname}</Typography>
            <Typography className={"font-normal text-[14px] leading-[24px] text-[#7A8395] tracking-normal"}>Sales</Typography>
          </div>
        </>) : (<>
        <Skeleton variant="circular" width={40} height={40} />
        <div className={!isOpen ? "hidden" : ""}>
          <Skeleton variant="text" width={120} />
          <Skeleton variant="text" width={50} />
        </div>
      </>)}
    </div>
  </aside>;
}