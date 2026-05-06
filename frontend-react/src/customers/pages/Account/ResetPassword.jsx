import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import {
  Button,
  TextField,
  Typography,
  CssBaseline,
  Container,
  Backdrop,
  CircularProgress,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { resetPassword } from "../../../State/Authentication/Action";

const initialValues = {
  email: "",
  code: "",
  password: "",
  confirmPassword: "",
};

const validationSchema = Yup.object({
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
  code: Yup.string().required("Verification code is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password"), null], "Passwords must match")
    .required("Confirm password is required"),
});

const ResetPassword = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { auth } = useSelector((store) => store);

  const emailFromState = location.state?.email || "";

  const handleSubmit = (values) => {
    dispatch(
      resetPassword({
        data: {
          email: values.email,
          code: values.code,
          password: values.password,
        },
        navigate,
      })
    );
  };

  return (
    <>
      <Container component="main" maxWidth="xs">
        <CssBaseline />
        <div>
          <Typography className="text-center" variant="h5" sx={{ mb: 1 }}>
            Reset Password
          </Typography>

          <Typography className="text-center" variant="body2" sx={{ mb: 2 }}>
            Enter the verification code sent to your email and set a new password.
          </Typography>

          <Formik
            initialValues={{ ...initialValues, email: emailFromState }}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
            enableReinitialize
          >
            <Form>
              <Field
                as={TextField}
                variant="outlined"
                margin="normal"
                fullWidth
                label="Email Address"
                name="email"
                id="email"
                autoComplete="email"
                helperText={<ErrorMessage name="email" />}
              />

              <Field
                as={TextField}
                variant="outlined"
                margin="normal"
                fullWidth
                label="Verification Code"
                name="code"
                id="code"
                helperText={<ErrorMessage name="code" />}
              />

              <Field
                as={TextField}
                variant="outlined"
                margin="normal"
                fullWidth
                label="New Password"
                name="password"
                id="password"
                type="password"
                helperText={<ErrorMessage name="password" />}
              />

              <Field
                as={TextField}
                variant="outlined"
                margin="normal"
                fullWidth
                label="Confirm Password"
                name="confirmPassword"
                id="confirmPassword"
                type="password"
                helperText={<ErrorMessage name="confirmPassword" />}
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                color="primary"
                sx={{ mt: 2, padding: "1rem" }}
              >
                Reset Password
              </Button>
            </Form>
          </Formik>
        </div>
      </Container>

      <Backdrop
        sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
        open={auth.isLoading}
      >
        <CircularProgress color="inherit" />
      </Backdrop>
    </>
  );
};

export default ResetPassword;