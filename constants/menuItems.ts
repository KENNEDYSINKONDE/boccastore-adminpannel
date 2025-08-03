import { FiHome, FiBox, FiTag, FiUsers, FiUserCheck, FiSettings } from "react-icons/fi";
import { MenuGroup } from "@/types/menu";

export const MenuItems: MenuGroup[] = [
  {
    title: "MAIN",
    items: [
      {
        label: "Dashboard",
        href: "/admin",
        icon: FiHome,
      },
    ],
  },
  {
    title: "MANAGEMENT",
    items: [
      {
        label: "Products",
        href: "/admin/products",
        icon: FiBox,
      },
      {
        label: "Category",
        href: "/categories",
        icon: FiTag,
      },
      {
        label: "Roles",
        href: "/admin/roles",
        icon: FiUserCheck,
      },
      {
        label: "Users",
        href: "/admin/users",
        icon: FiUsers,
      },
    ],
  },
  {
    title: "SETTINGS",
    items: [
      {
        label: "Preferences",
        href: "/admin/settings",
        icon: FiSettings,
      },
    ],
  },
];
