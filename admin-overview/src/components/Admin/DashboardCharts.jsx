import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const revenueData = [
  { month: "Jan", revenue: 12000 },
  { month: "Feb", revenue: 18000 },
  { month: "Mar", revenue: 15000 },
  { month: "Apr", revenue: 22000 },
  { month: "May", revenue: 26000 },
  { month: "Jun", revenue: 21000 },
];

const bookingData = [
  { name: "Confirmed", value: 70 },
  { name: "Pending", value: 20 },
  { name: "Cancelled", value: 10 },
];

const COLORS = ["#22c55e", "#eab308", "#ef4444"];

const DashboardCharts = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">

      {/* Revenue Chart */}

      <div className="bg-[#11121b] border border-gray-800 rounded-xl p-6">

        <h2 className="text-xl font-bold mb-6">
          Monthly Revenue
        </h2>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={revenueData}>

            <CartesianGrid strokeDasharray="3 3" stroke="#333" />

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip />

            <Bar
              dataKey="revenue"
              fill="#facc15"
              radius={[6, 6, 0, 0]}
            />

          </BarChart>
        </ResponsiveContainer>

      </div>

      {/* Booking Status */}

      <div className="bg-[#11121b] border border-gray-800 rounded-xl p-6">

        <h2 className="text-xl font-bold mb-6">
          Booking Status
        </h2>

        <ResponsiveContainer width="100%" height={300}>

          <PieChart>

            <Pie
              data={bookingData}
              dataKey="value"
              outerRadius={100}
              label
            >

              {bookingData.map((entry, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index]}
                />
              ))}

            </Pie>

            <Tooltip />

          </PieChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
};

export default DashboardCharts;