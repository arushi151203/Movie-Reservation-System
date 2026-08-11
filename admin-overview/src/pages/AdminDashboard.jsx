import { useState } from "react";

import Sidebar from "../components/Admin/Sidebar";
import AdminNavbar from "../components/Admin/AdminNavbar";
import AdminStats from "../components/Admin/AdminStats";
import DashboardWidgets from "../components/Admin/DashboardWidgets";
import DashboardCharts from "../components/Admin/DashboardCharts";
import BookingTable from "../components/Admin/BookingTable";

const AdminDashboard = () => {
  const [activeTab] = useState("Overview");

  return (
    <div className="flex bg-[#090913] text-white min-h-screen">

      <Sidebar
        activeTab={activeTab}
        setActiveTab={() => {}}
      />

      <div className="flex-1 p-8">

        <AdminNavbar />

        <h1 className="text-4xl font-bold mb-6">
          Admin Overview
        </h1>

        <AdminStats />

        <DashboardWidgets />

        <DashboardCharts />

        <BookingTable />

      </div>

    </div>
  );
};

export default AdminDashboard;