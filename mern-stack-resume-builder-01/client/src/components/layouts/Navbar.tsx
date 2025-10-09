import { Link } from "react-router";
import ProfileInfoCard from "../Cards/ProfileInfoCard";

//

export default function Navbar({ activeMenu }) {
  return (
    <nav className="h-16 border-b border-gray-200/50 px-4 md:px-8 lg:px-12">
      <div className="h-full flex items-center justify-between">
        <Link to={"/dashboard"}>
          <h2 className="text-lg md:text-xl font-medium text-black leading-5">
            Resume Builder
          </h2>
        </Link>

        <ProfileInfoCard />
      </div>
    </nav>
  );
}
