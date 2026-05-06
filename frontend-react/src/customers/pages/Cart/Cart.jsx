import {
  Button,
  Card,
  Divider,
  Snackbar,
  Radio,
  RadioGroup,
  FormControlLabel,
  TextField as MuiTextField,
} from "@mui/material";
import React, { Fragment, useEffect, useState } from "react";
import AddressCard from "../../components/Address/AddressCard";
import CartItemCard from "../../components/CartItem/CartItemCard";
import { useDispatch, useSelector } from "react-redux";

import AddLocationAltIcon from "@mui/icons-material/AddLocationAlt";
import { Box, Modal, Grid, TextField } from "@mui/material";
import { Formik, Field, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import { createOrder } from "../../../State/Customers/Orders/Action";
import { findCart } from "../../../State/Customers/Cart/cart.action";
import { isValid } from "../../util/ValidToOrder";
import { cartTotal } from "./totalPay";
import RemoveShoppingCartIcon from "@mui/icons-material/RemoveShoppingCart";

const initialValues = {
  streetAddress: "",
  state: "",
  pincode: "",
  city: "",
};

const validationSchema = Yup.object().shape({
  streetAddress: Yup.string().required("Street Address is required"),
  state: Yup.string().required("State is required"),
  pincode: Yup.string()
    .required("Pincode is required")
    .matches(/^\d{4,6}$/, "Pincode must be 4 to 6 digits"),
  city: Yup.string().required("City is required"),
});

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 450,
  bgcolor: "background.paper",
  boxShadow: 24,
  outline: "none",
  p: 4,
};

const DELIVERY_CHARGE = 21;
const PLATFORM_FEE = 5;
const SERVICE_CHARGE = 33;

const Cart = () => {
  const [openSnackbar, setOpenSnakbar] = useState(false);
  const [openAddressModal, setOpenAddressModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [transactionId, setTransactionId] = useState("");

  const dispatch = useDispatch();
  const { cart, auth } = useSelector((store) => store);

  const jwt = auth?.jwt || localStorage.getItem("jwt");
  const itemTotal = cartTotal(cart?.cartItems || []);
  const grandTotal = itemTotal + DELIVERY_CHARGE + PLATFORM_FEE + SERVICE_CHARGE;

  const handleCloseAddressModal = () => {
    setOpenAddressModal(false);
  };

  const handleOpenAddressModal = () => setOpenAddressModal(true);

  useEffect(() => {
    if (jwt) {
      dispatch(findCart(jwt));
    }
  }, [dispatch, jwt]);

  const getPaymentStatus = () => {
    if (paymentMethod === "COD") {
      return "PENDING";
    }
    return transactionId ? "PAID" : "PENDING";
  };

  const handleSubmit = (values, { resetForm }) => {
    if (!cart?.cartItems || cart.cartItems.length === 0) {
      return;
    }

    if ((paymentMethod === "BKASH" || paymentMethod === "NAGAD") && !transactionId) {
      alert("Please enter transaction ID");
      return;
    }

    const data = {
      jwt,
      order: {
        restaurantId: cart.cartItems[0]?.food?.restaurant?.id,
        deliveryAddress: {
          fullName: auth?.user?.fullName,
          streetAddress: values.streetAddress,
          city: values.city,
          state: values.state,
          postalCode: values.pincode,
          country: "Bangladesh",
        },
        paymentMethod,
        transactionId: paymentMethod === "COD" ? "" : transactionId,
        paymentStatus: getPaymentStatus(),
      },
    };

    console.log("order data", data);

    if (isValid(cart.cartItems)) {
      dispatch(createOrder(data));
      resetForm();
      setTransactionId("");
      setPaymentMethod("COD");
      handleCloseAddressModal();
    } else {
      setOpenSnakbar(true);
    }
  };

  const createOrderUsingSelectedAddress = (deliveryAddress) => {
    if (!cart?.cartItems || cart.cartItems.length === 0) {
      return;
    }

    if ((paymentMethod === "BKASH" || paymentMethod === "NAGAD") && !transactionId) {
      alert("Please enter transaction ID");
      return;
    }

    const data = {
      jwt,
      order: {
        restaurantId: cart.cartItems[0]?.food?.restaurant?.id,
        deliveryAddress: {
          fullName: deliveryAddress?.fullName || auth?.user?.fullName,
          streetAddress: deliveryAddress?.streetAddress,
          city: deliveryAddress?.city,
          state: deliveryAddress?.state,
          postalCode: deliveryAddress?.postalCode || deliveryAddress?.pincode,
          country: deliveryAddress?.country || "Bangladesh",
        },
        paymentMethod,
        transactionId: paymentMethod === "COD" ? "" : transactionId,
        paymentStatus: getPaymentStatus(),
      },
    };

    console.log("selected address order data", data);

    if (isValid(cart.cartItems)) {
      dispatch(createOrder(data));
    } else {
      setOpenSnakbar(true);
    }
  };

  const handleCloseSankBar = () => setOpenSnakbar(false);

  return (
    <Fragment>
      {cart?.cartItems?.length > 0 ? (
        <main className="lg:flex justify-between">
          <section className="lg:w-[30%] space-y-6 lg:min-h-screen pt-10">
            {cart?.cartItems?.map((item) => (
              <CartItemCard key={item.id} item={item} />
            ))}

            <Divider />

            <div className="billDetails px-5 text-sm">
              <p className="font-extralight py-5">Bill Details</p>

              <div className="space-y-3">
                <div className="flex justify-between text-gray-400">
                  <p>Item Total</p>
                  <p>৳{itemTotal}</p>
                </div>

                <div className="flex justify-between text-gray-400">
                  <p>Delivery Charge</p>
                  <p>৳{DELIVERY_CHARGE}</p>
                </div>

                <div className="flex justify-between text-gray-400">
                  <p>Platform Fee</p>
                  <p>৳{PLATFORM_FEE}</p>
                </div>

                <div className="flex justify-between text-gray-400">
                  <p>VAT & Service Charge</p>
                  <p>৳{SERVICE_CHARGE}</p>
                </div>

                <Divider />

                <div className="flex justify-between text-gray-200 font-semibold">
                  <p>Total Pay</p>
                  <p>৳{grandTotal}</p>
                </div>
              </div>
            </div>

            <Divider />

            <div className="px-5 py-4">
              <h2 className="text-lg font-semibold mb-4">Select Payment Method</h2>

              <RadioGroup
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
              >
                <FormControlLabel value="COD" control={<Radio />} label="Cash on Delivery" />
                <FormControlLabel value="BKASH" control={<Radio />} label="bKash" />
                <FormControlLabel value="NAGAD" control={<Radio />} label="Nagad" />
              </RadioGroup>

              {paymentMethod === "BKASH" && (
                <div className="mt-4 space-y-3">
                  <p className="text-pink-500 font-medium">
                    Send money to bKash: 01XXXXXXXXX
                  </p>
                  <MuiTextField
                    fullWidth
                    label="Enter bKash Transaction ID"
                    variant="outlined"
                    value={transactionId}
                    onChange={(e) => setTransactionId(e.target.value)}
                  />
                </div>
              )}

              {paymentMethod === "NAGAD" && (
                <div className="mt-4 space-y-3">
                  <p className="text-orange-500 font-medium">
                    Send money to Nagad: 01XXXXXXXXX
                  </p>
                  <MuiTextField
                    fullWidth
                    label="Enter Nagad Transaction ID"
                    variant="outlined"
                    value={transactionId}
                    onChange={(e) => setTransactionId(e.target.value)}
                  />
                </div>
              )}
            </div>
          </section>

          <Divider orientation="vertical" flexItem />

          <section className="lg:w-[70%] flex justify-center px-5 pb-10 lg:pb-0">
            <div>
              <h1 className="text-center font-semibold text-2xl py-10">
                Choose Delivery Address
              </h1>

              <div className="flex gap-5 flex-wrap justify-center">
                {(auth?.user?.addresses || []).map((item, index) => (
                  <AddressCard
                    key={index}
                    handleSelectAddress={createOrderUsingSelectedAddress}
                    item={item}
                    showButton={true}
                  />
                ))}

                <Card className="flex flex-col justify-center items-center p-5 w-64">
                  <div className="flex space-x-5">
                    <AddLocationAltIcon />
                    <div className="space-y-5">
                      <p>Add New Address</p>
                      <Button
                        onClick={handleOpenAddressModal}
                        sx={{ padding: ".75rem" }}
                        fullWidth
                        variant="contained"
                      >
                        Add
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </section>
        </main>
      ) : (
        <div className="flex h-[90vh] justify-center items-center">
          <div className="text-center space-y-5">
            <RemoveShoppingCartIcon sx={{ width: "10rem", height: "10rem" }} />
            <p className="font-bold text-3xl">Your Cart Is Empty</p>
          </div>
        </div>
      )}

      <Modal open={openAddressModal} onClose={handleCloseAddressModal}>
        <Box sx={style}>
          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            <Form>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <Field
                    name="streetAddress"
                    as={TextField}
                    label="Street Address"
                    fullWidth
                    variant="outlined"
                    helperText={
                      <ErrorMessage name="streetAddress">
                        {(msg) => <span className="text-red-600">{msg}</span>}
                      </ErrorMessage>
                    }
                  />
                </Grid>

                <Grid item xs={6}>
                  <Field
                    name="state"
                    as={TextField}
                    label="State"
                    fullWidth
                    variant="outlined"
                    helperText={
                      <ErrorMessage name="state">
                        {(msg) => <span className="text-red-600">{msg}</span>}
                      </ErrorMessage>
                    }
                  />
                </Grid>

                <Grid item xs={6}>
                  <Field
                    name="pincode"
                    as={TextField}
                    label="Postal Code"
                    fullWidth
                    variant="outlined"
                    helperText={
                      <ErrorMessage name="pincode">
                        {(msg) => <span className="text-red-600">{msg}</span>}
                      </ErrorMessage>
                    }
                  />
                </Grid>

                <Grid item xs={12}>
                  <Field
                    name="city"
                    as={TextField}
                    label="City"
                    fullWidth
                    variant="outlined"
                    helperText={
                      <ErrorMessage name="city">
                        {(msg) => <span className="text-red-600">{msg}</span>}
                      </ErrorMessage>
                    }
                  />
                </Grid>

                <Grid item xs={12}>
                  <Button type="submit" variant="contained" color="primary">
                    Deliver Here
                  </Button>
                </Grid>
              </Grid>
            </Form>
          </Formik>
        </Box>
      </Modal>

      <Snackbar
        open={openSnackbar}
        autoHideDuration={6000}
        onClose={handleCloseSankBar}
        message="Please add items only from one restaurant at a time"
      />
    </Fragment>
  );
};

export default Cart;