//

import useUserContext from "../../hooks/useUserContext";
import type { iChildren } from "../../types";
import Navbar from "./Navbar";

interface iProps extends iChildren {
  activeMenu?: boolean;
}

export default function DashboardLayout({ children, activeMenu }: iProps) {
  const { user } = useUserContext();

  return (
    <div className="bg-purple-100/40">
      <Navbar activeMenu={activeMenu} />

      {user && <div className="py-4 px-4 md:px-8 lg:px-12">{children}</div>}
    </div>
  );
}
