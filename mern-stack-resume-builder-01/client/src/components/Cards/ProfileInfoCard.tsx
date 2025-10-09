//

import { UserIcon } from "lucide-react";
import { useNavigate } from "react-router";
import useUserContext from "../../hooks/useUserContext";

export default function ProfileInfoCard() {
  const { user, clearUser } = useUserContext();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    clearUser();
    navigate("/");
  };

  return (
    <div className="flex items-center">
      <div className="size-11 bg-gray-300/40 rounded-full overflow-hidden mr-3 grid place-content-center">
        {user?.profileImageUrl ? (
          <img
            src={user.profileImageUrl}
            alt="profile image"
            className="w-full h-full object-cover"
          />
        ) : (
          <UserIcon size={24} />
        )}
      </div>

      <div>
        <h3 className="text-[15px] font-semibold leading-3 line-clamp-1">
          {user?.name ?? "Abdullah"}
        </h3>
        <button
          className="text-purple-500 text-sm font-semibold cursor-pointer hover:underline transition-all duration-200"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </div>
  );
}
