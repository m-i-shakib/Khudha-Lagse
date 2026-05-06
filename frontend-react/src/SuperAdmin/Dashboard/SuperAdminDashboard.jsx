import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getAdminStats,
} from "../../State/SuperAdmin/superAdmin.action";

const SuperAdminDashboard = () => {
  const dispatch = useDispatch();
  const { superAdmin } = useSelector((state) => state);

  useEffect(() => {
    dispatch(getAdminStats());
  }, [dispatch]);

  return (
    <div className="p-8 min-h-screen bg-[#0f172a]">
      <h1 className="text-3xl font-bold text-white mb-8">
        Super Admin Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#111827] text-white p-6 rounded-2xl shadow border border-gray-700">
          <h2 className="text-lg font-medium mb-2">Total Customers</h2>
          <p className="text-4xl font-bold">
            {superAdmin?.adminStats?.totalCustomers || 0}
          </p>
        </div>

        <div className="bg-[#111827] text-white p-6 rounded-2xl shadow border border-gray-700">
          <h2 className="text-lg font-medium mb-2">Total Restaurants</h2>
          <p className="text-4xl font-bold">
            {superAdmin?.adminStats?.totalRestaurants || 0}
          </p>
        </div>

        <div className="bg-[#111827] text-white p-6 rounded-2xl shadow border border-gray-700">
          <h2 className="text-lg font-medium mb-2">Pending Requests</h2>
          <p className="text-4xl font-bold">
            {superAdmin?.adminStats?.pendingRestaurants || 0}
          </p>
        </div>

        <div className="bg-[#111827] text-white p-6 rounded-2xl shadow border border-gray-700">
          <h2 className="text-lg font-medium mb-2">Approved Restaurants</h2>
          <p className="text-4xl font-bold">
            {superAdmin?.adminStats?.approvedRestaurants || 0}
          </p>
        </div>

        <div className="bg-[#111827] text-white p-6 rounded-2xl shadow border border-gray-700">
          <h2 className="text-lg font-medium mb-2">Rejected Restaurants</h2>
          <p className="text-4xl font-bold">
            {superAdmin?.adminStats?.rejectedRestaurants || 0}
          </p>
        </div>

        <div className="bg-[#111827] text-white p-6 rounded-2xl shadow border border-gray-700">
          <h2 className="text-lg font-medium mb-2">Restaurant Owners</h2>
          <p className="text-4xl font-bold">
            {superAdmin?.adminStats?.totalRestaurantOwners || 0}
          </p>
        </div>
      </div>
    </div>
  );
};

export default SuperAdminDashboard;