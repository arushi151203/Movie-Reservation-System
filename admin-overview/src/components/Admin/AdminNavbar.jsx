import { Bell, Search, User } from "lucide-react";

const AdminNavbar = () => {
  return (
    <div className="flex items-center justify-between mb-8">

      <div className="relative w-96">

        <Search
          size={18}
          className="absolute left-4 top-3 text-gray-400"
        />

        <input
          type="text"
          placeholder="Search movies, theaters..."
          className="w-full bg-[#11121b] border border-gray-700 rounded-lg pl-11 pr-4 py-3 outline-none focus:border-yellow-500"
        />

      </div>

      <div className="flex items-center gap-6">

        <Bell
          className="cursor-pointer hover:text-yellow-500"
          size={22}
        />

        <div className="flex items-center gap-3">

          <div className="bg-yellow-500 w-10 h-10 rounded-full flex items-center justify-center">

            <User size={20} className="text-black" />

          </div>

          <div>

            <h3 className="font-semibold">
              Shyam
            </h3>

            <p className="text-gray-400 text-sm">
              Administrator
            </p>

          </div>

        </div>

      </div>

    </div>
  );
};

export default AdminNavbar;