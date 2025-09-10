import { RoutesEnum } from "./routes.ts";

import DashboardIcon from "assets/icons/dashboard.svg";
import SearchIcon from "assets/icons/search.svg";
import AddTemplateIcon from "assets/icons/add-template.svg";
import GraphIcon from "assets/icons/graph.svg";
import CheckListIcon from "assets/icons/check-list.svg";
import InboxIcon from "assets/icons/inbox.svg";
import CoinsIcon from "assets/icons/coins.svg";
import AnalyticsIcon from "assets/icons/analytics.svg";

export enum NavLinksLabelsEnum {
  DASHBOARD = "Dashboard",
  FIND_NEW = "Find New",
  LISTS = "Lists",
  TEMPLATES = "Templates",
  SEQUENCES = "Sequences",
  TASKS = "Tasks",
  INBOX = "Inbox",
  DEALS = "Deals",
  ANALYTICS = "Analytics",
}

export const navLinks = [
  {
    label: NavLinksLabelsEnum.DASHBOARD,
    path: RoutesEnum.DASHBOARD,
    icon: DashboardIcon,
  },
  {
    label: NavLinksLabelsEnum.FIND_NEW,
    path: RoutesEnum.FIND_NEW,
    icon: SearchIcon,
  },
  {
    label: NavLinksLabelsEnum.LISTS,
    path: RoutesEnum.LISTS,
    icon: DashboardIcon,

  },
  {
    label: NavLinksLabelsEnum.TEMPLATES,
    path: RoutesEnum.TEMPLATES,
    icon: AddTemplateIcon,
  },
  {
    label: NavLinksLabelsEnum.SEQUENCES,
    path: RoutesEnum.SEQUENCES,
    icon: GraphIcon,
  },
  {
    label: NavLinksLabelsEnum.TASKS,
    path: RoutesEnum.TASKS,
    icon: CheckListIcon,
  },
  {
    label: NavLinksLabelsEnum.INBOX,
    path: RoutesEnum.INBOX,
    icon: InboxIcon,
  },
  {
    label: NavLinksLabelsEnum.DEALS,
    path: RoutesEnum.DEALS,
    icon: CoinsIcon,
  },
  {
    label: NavLinksLabelsEnum.ANALYTICS,
    path: RoutesEnum.ANALYTICS,
    icon: AnalyticsIcon,
  },
];