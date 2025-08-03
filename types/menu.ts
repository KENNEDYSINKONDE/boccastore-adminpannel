import { IconType } from "react-icons";

export interface MenuItem {
  label: string;
  href: string;
  icon: IconType;
}

export interface MenuGroup {
  title: string;
  items: MenuItem[];
}
