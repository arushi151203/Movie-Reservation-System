const AdminTabs = ({ activeTab, setActiveTab }) => {

  const tabs = [
    "Overview",
    "Movies",
    "Theaters",
    "Showtimes",
  ];

  return (
    <div className="flex gap-10 border-b border-gray-800 mt-12">

      {tabs.map((tab) => (

        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className={`pb-4 ${
            activeTab === tab
              ? "text-yellow-500 border-b-2 border-yellow-500"
              : "text-gray-400"
          }`}
        >
          {tab}
        </button>

      ))}

    </div>
  );
};

export default AdminTabs;