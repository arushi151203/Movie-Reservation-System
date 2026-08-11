import {
  Ticket,
  IndianRupee,
  Users,
  Activity,
} from "lucide-react";

const DashboardWidgets = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">

      {/* Today's Summary */}

      <div className="bg-[#11121b] border border-gray-800 rounded-xl p-6">

        <h2 className="text-xl font-bold mb-5">
          Today's Summary
        </h2>

        <div className="space-y-5">

          <div className="flex justify-between items-center">

            <div className="flex items-center gap-3">

              <Ticket className="text-yellow-500" />

              <span>Bookings</span>

            </div>

            <span className="font-bold text-xl">
              18
            </span>

          </div>

          <div className="flex justify-between items-center">

            <div className="flex items-center gap-3">

              <IndianRupee className="text-green-500" />

              <span>Revenue</span>

            </div>

            <span className="font-bold text-xl">
              ₹12,500
            </span>

          </div>

          <div className="flex justify-between items-center">

            <div className="flex items-center gap-3">

              <Users className="text-blue-500" />

              <span>Customers</span>

            </div>

            <span className="font-bold text-xl">
              6
            </span>

          </div>

        </div>

      </div>

      {/* Recent Activity */}

      <div className="lg:col-span-2 bg-[#11121b] border border-gray-800 rounded-xl p-6">

        <div className="flex items-center gap-3 mb-5">

          <Activity className="text-yellow-500" />

          <h2 className="text-xl font-bold">
            Recent Activity
          </h2>

        </div>

        <div className="space-y-4">

          <div className="flex justify-between border-b border-gray-800 pb-3">

            <span>🎟 Rahul Sharma booked Avengers</span>

            <span className="text-gray-400">
              2 min ago
            </span>

          </div>

          <div className="flex justify-between border-b border-gray-800 pb-3">

            <span>🎟 Priya Patil booked Avatar 2</span>

            <span className="text-gray-400">
              8 min ago
            </span>

          </div>

          <div className="flex justify-between border-b border-gray-800 pb-3">

            <span>❌ Amit Kumar cancelled Kalki</span>

            <span className="text-gray-400">
              20 min ago
            </span>

          </div>

          <div className="flex justify-between">

            <span>💳 Sneha Joshi payment successful</span>

            <span className="text-gray-400">
              35 min ago
            </span>

          </div>

        </div>

      </div>

    </div>
  );
};

export default DashboardWidgets;