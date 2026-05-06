import React, { useEffect } from "react";
import { Card, CardContent, Chip } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { getUsersOrders } from "../../../State/Customers/Orders/Action";

const Payments = () => {
  const dispatch = useDispatch();
  const jwt = localStorage.getItem("jwt");

  const { order } = useSelector((store) => store);

  useEffect(() => {
    if (jwt) {
      dispatch(getUsersOrders(jwt));
    }
  }, [dispatch, jwt]);

  return (
    <div className="p-10 text-white">
      <h1 className="text-3xl font-bold text-center mb-8">Payment History</h1>

      <div className="space-y-5">
        {order?.orders?.length > 0 ? (
          order.orders.map((item) => (
            <Card
              key={item.id}
              sx={{
                backgroundColor: "#1f1f1f",
                color: "white",
                borderRadius: "16px",
              }}
            >
              <CardContent>
                <div className="flex justify-between items-start flex-wrap gap-4">
                  <div className="space-y-2">
                    <p className="text-lg font-semibold">
                      Order #{item.id}
                    </p>

                    <p>
                      <span className="font-medium">Foods:</span>{" "}
                      {item.items?.map((foodItem) => foodItem.food?.name).join(", ")}
                    </p>

                    <p>
                      <span className="font-medium">Total Amount:</span> ৳
                      {item.totalAmount}
                    </p>

                    <p>
                      <span className="font-medium">Payment Method:</span>{" "}
                      {item.paymentMethod || "COD"}
                    </p>

                    <p>
                      <span className="font-medium">Transaction ID:</span>{" "}
                      {item.transactionId ? item.transactionId : "N/A"}
                    </p>

                    <p>
                      <span className="font-medium">Payment Status:</span>{" "}
                      {item.paymentStatus || "PENDING"}
                    </p>

                    <p>
                      <span className="font-medium">Order Status:</span>{" "}
                      {item.orderStatus}
                    </p>

                    <p>
                      <span className="font-medium">Date:</span>{" "}
                      {item.createdAt
                        ? new Date(item.createdAt).toLocaleString()
                        : "N/A"}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2">
                    <Chip
                      label={item.paymentMethod || "COD"}
                      color="primary"
                    />
                    <Chip
                      label={item.paymentStatus || "PENDING"}
                      color={
                        item.paymentStatus === "PAID" ? "success" : "warning"
                      }
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <div className="text-center text-gray-400 text-lg">
            No payment history found
          </div>
        )}
      </div>
    </div>
  );
};

export default Payments;