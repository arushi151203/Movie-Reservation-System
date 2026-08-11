import StatCard from "./StatCard";

const AdminStats = () => {
  const stats = [
    { title: "Films", value: "06" },
    { title: "Theaters", value: "03" },
    { title: "Confirmed Bookings", value: "128" },
    { title: "Revenue", value: "$12,450" },
  ];

  return (
    <div className="grid grid-cols-4 gap-6">
      {stats.map((item) => (
        <StatCard
          key={item.title}
          title={item.title}
          value={item.value}
        />
      ))}
    </div>
  );
};

export default AdminStats;