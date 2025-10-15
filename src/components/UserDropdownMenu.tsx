import React from "react";

type Props = {
  isLoggedIn: boolean;
  userData: any;
  isAdmin: boolean;
  onLogout: () => void;
  onNavigate: (path: string) => void;
};

const UserDropdownMenu: React.FC<Props> = ({
  userData,
  isAdmin,
  onLogout,
  onNavigate,
}) => (
  <div className="relative">
    <button className="px-4 py-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium">
      {userData?.name || "Account"}
    </button>
    {/* You can add dropdown logic here */}
    <div className="absolute right-0 mt-2 w-40 bg-white border rounded shadow-lg z-10">
      <button
        className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
        onClick={() => onNavigate("/profile")}
      >
        Profile
      </button>
      {isAdmin && (
        <button
          className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
          onClick={() => onNavigate("/admin")}
        >
          Admin Panel
        </button>
      )}
      <button
        className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
        onClick={onLogout}
      >
        Logout
      </button>
    </div>
  </div>
);

export default UserDropdownMenu;
