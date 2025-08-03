"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MenuItems } from "@/constants/menuItems";
import { cn } from "@/lib/utils";

const Menu = () => {
  const pathname = usePathname();

  return (
    <aside className="min-h-screen   text-white p-2 ">
      {MenuItems.map((group) => (
        <div key={group.title} className="mb-6">
          {/* Show group title only on large screens */}
          <h4 className="hidden lg:block text-gray-400 text-xs uppercase mb-2 pl-3">{group.title}</h4>
          <ul className="space-y-1">
            {group.items.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <Link
                  href={href}
                  className={cn(
                    "flex items-center justify-center lg:justify-start gap-3 px-3 py-2 rounded-md hover:bg-gray-700 transition",
                    pathname === href && "bg-gray-700"
                  )}
                >
                  {/* Ensure icons are visible on all screen sizes */}
                  <Icon className="text-xl shrink-0" />
                  {/* Show label only on large screens */}
                  <span className="hidden lg:inline">{label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </aside>
  );
};

export default Menu;
