import { NavLink } from "react-router";
import { navLinks } from "../../../../models/nav-links.ts";
import { Typography, Badge, ListItem, List } from "@mui/material";
import { RoutesEnum } from "../../../../models/routes.ts";

type Props = {
  inboxCount: number;
  isSidebarOpen: boolean;
};

export function Nav({ inboxCount, isSidebarOpen }: Props) {
  function renderNavItems() {
    return navLinks.map(({ label, path, icon }) => {
        const Icon = icon;

        return (
          <NavLink key={path} to={path} className={({ isActive }) =>
            `${isActive && "[&>li>p]:text-[#0A9B94] [&>li>svg>path]:stroke-[#0A9B94] before:absolute before:rounded-br-[3px] before:rounded-tr-[3px] before:content-[''] before:w-[3px] before:h-full before:bg-[#0A9B94]"} relative`
          }>
            <ListItem key={label} className="gap-2 h-8 hover:[&>p]:text-[#010E27]">
              <Icon />
              {isSidebarOpen && <Typography className="font-medium leading-[18px] text-[#7A8395] ">{label}</Typography>}

              {path === RoutesEnum.INBOX && isSidebarOpen &&
                <Badge badgeContent={inboxCount} color="secondary" className="absolute right-8 [&>span]:p-[8px]" />}
            </ListItem>

          </NavLink>
        );
      },
    );
  }

  return <List className="flex flex-col gap-4">
    {renderNavItems()}
  </List>;
}