import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getCustomers,
  getRestaurantOwners,
  getPendingRestaurants,
} from "../../State/SuperAdmin/superAdmin.action";

const SuperAdminDashboard = () => {
  const dispatch = useDispatch();
  const { superAdmin } = useSelector((state) => state);

  useEffect(() => {
    dispatch(getCustomers());
    dispatch(getRestaurantOwners());
    dispatch(getPendingRestaurants());
  }, [dispatch]);

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-8 text-white">
        Super Admin Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#111827] text-white shadow p-6 rounded-lg border border-gray-700">
          <h2 className="text-lg font-medium mb-2">Total Customers</h2>
          <p className="text-3xl font-bold">
            {superAdmin?.customers?.length || 0}
          </p>
        </div>

        <div className="bg-[#111827] text-white shadow p-6 rounded-lg border border-gray-700">
          <h2 className="text-lg font-medium mb-2">Restaurant Owners</h2>
          <p className="text-3xl font-bold">
            {superAdmin?.restaurantOwners?.length || 0}
          </p>
        </div>

        <div className="bg-[#111827] text-white shadow p-6 rounded-lg border border-gray-700">
          <h2 className="text-lg font-medium mb-2">
            Pending Restaurant Requests
          </h2>
          <p className="text-3xl font-bold">
            {superAdmin?.pendingRestaurants?.length || 0}
          </p>
        </div>
      </div>
    </div>
  );
};

export default SuperAdminDashboard;