import {
  LayoutDashboard,
  Film,
  Building2,
  CalendarDays,
  Ticket,
  Users,
  Settings,
  LogOut,
} from "lucide-react";

const Sidebar = ({ activeTab, setActiveTab }) => {
  const menu = [
    {
      title: "Overview",
      icon: <LayoutDashboard size={20} />,
    },
    {
      title: "Movies",
      icon: <Film size={20} />,
    },
    {
      title: "Theaters",
      icon: <Building2 size={20} />,
    },
    {
      title: "Showtimes",
      icon: <CalendarDays size={20} />,
    },
    {
      title: "Bookings",
      icon: <Ticket size={20} />,
    },
    {
      title: "Customers",
      icon: <Users size={20} />,
    },
  ];

  return (
    <div className="w-64 bg-[#11121b] min-h-screen border-r border-gray-800">

      <div className="text-3xl font-bold text-yellow-500 p-8">
        CineAdmin
      </div>

      <div className="px-4">

        {menu.map((item) => (

          <button
            key={item.title}
            onClick={() => setActiveTab(item.title)}
            className={`w-full flex items-center gap-4 px-4 py-4 rounded-lg mb-2 transition-all

            ${
              activeTab === item.title
                ? "bg-yellow-500 text-black"
                : "hover:bg-[#1c1d2a]"
            }`}
          >

            {item.icon}

            {item.title}

          </button>

        ))}

      </div>

      <div className="absolute bottom-10 left-4">

        <button className="flex items-center gap-3 px-4 py-3 hover:bg-[#1c1d2a] rounded-lg">

          <Settings size={20} />

          Settings

        </button>

        <button className="flex items-center gap-3 px-4 py-3 hover:bg-[#1c1d2a] rounded-lg">

          <LogOut size={20} />

          Logout

        </button>

      </div>

    </div>
  );
};

export default Sidebar;