import React, { useEffect } from "react";
import RestaurantCard from "./RestaurantCard";
import { useDispatch, useSelector } from "react-redux";
import { getRestaurantByUserId } from "../../State/Customers/Restaurant/restaurant.action";
import AddRestaurantCard from "./AddRestaurantCard";

const AdminDashboard = () => {
  const dispatch = useDispatch();
  const { restaurant } = useSelector((state) => state);

  useEffect(() => {
    dispatch(getRestaurantByUserId());
  }, [dispatch]);

  // safe restaurant list
  const userRestaurant = restaurant?.usersRestaurant || [];

  // status checks
  const pendingRestaurant = userRestaurant.find(
    (r) => r.status === "PENDING"
  );

  const rejectedRestaurant = userRestaurant.find(
    (r) => r.status === "REJECTED"
  );

  const approvedRestaurants = userRestaurant.filter(
    (item) => item.status === "APPROVED"
  );

  return (
    <div className="lg:px-20">
      {/* Pending Approval Message */}
      {pendingRestaurant && (
        <div className="bg-yellow-100 border border-yellow-400 text-yellow-800 p-4 rounded-lg mb-6 text-center">
          <h2 className="text-lg font-semibold">
            Your restaurant is waiting for Super Admin approval
          </h2>
          <p>Please wait until the admin approves your restaurant.</p>
        </div>
      )}

      {/* Rejected Message */}
      {rejectedRestaurant && (
        <div className="bg-red-100 border border-red-400 text-red-800 p-4 rounded-lg mb-6 text-center">
          <h2 className="text-lg font-semibold">
            Your restaurant request has been rejected
          </h2>
          <p>
            Please contact support or create a new restaurant request.
          </p>
        </div>
      )}

      <div className="lg:flex flex-wrap justify-center">
        {/* Approved restaurants only */}
        {approvedRestaurants.map((item) => (
          <RestaurantCard key={item.id} item={item} />
        ))}

        {/* If no restaurant at all */}
        {userRestaurant.length < 1 && <AddRestaurantCard />}
      </div>
    </div>
  );
};

export default AdminDashboard;