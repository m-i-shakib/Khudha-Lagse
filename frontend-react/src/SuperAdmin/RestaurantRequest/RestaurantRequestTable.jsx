import {
  Avatar,
  Backdrop,
  Box,
  Button,
  Card,
  CardHeader,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Chip,
  Stack,
} from "@mui/material";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  approveRestaurant,
  rejectRestaurant,
  getPendingRestaurants,
} from "../../State/SuperAdmin/superAdmin.action";

const RestaurantRequestTable = ({ isDashboard = false, name }) => {
  const dispatch = useDispatch();
  const { superAdmin } = useSelector((store) => store);

  useEffect(() => {
    dispatch(getPendingRestaurants());
  }, [dispatch]);

  const pendingRestaurants = superAdmin?.pendingRestaurants || [];
  const visibleRequests = isDashboard
    ? pendingRestaurants.slice(0, 7)
    : pendingRestaurants;

  const handleApprove = (restaurantId) => {
    dispatch(approveRestaurant(restaurantId));
  };

  const handleReject = (restaurantId) => {
    dispatch(rejectRestaurant(restaurantId));
  };

  const getStatusChip = (status) => {
    if (status === "APPROVED") {
      return <Chip label="APPROVED" color="success" size="small" />;
    }

    if (status === "REJECTED") {
      return <Chip label="REJECTED" color="error" size="small" />;
    }

    return <Chip label="PENDING" color="warning" size="small" />;
  };

  return (
    <Box width="100%">
      <Card className="mt-1">
        <CardHeader
          title={name}
          sx={{
            pt: 2,
            alignItems: "center",
            "& .MuiCardHeader-action": { mt: 0.6 },
          }}
        />

        <TableContainer>
          <Table aria-label="restaurant request table">
            <TableHead>
              <TableRow>
                <TableCell>Banner</TableCell>
                <TableCell>Restaurant Name</TableCell>
                <TableCell align="center">Owner</TableCell>
                <TableCell align="center">Cuisine Type</TableCell>
                <TableCell align="center">City</TableCell>
                <TableCell align="center">Status</TableCell>
                {!isDashboard && <TableCell align="center">Action</TableCell>}
              </TableRow>
            </TableHead>

            <TableBody>
              {visibleRequests.map((item) => (
                <TableRow
                  hover
                  key={item.id}
                  sx={{ "&:last-of-type td, &:last-of-type th": { border: 0 } }}
                >
                  <TableCell>
                    <Avatar
                      alt={item.name || "Restaurant"}
                      src={item?.images?.[0] || ""}
                    >
                      {item.name ? item.name.charAt(0).toUpperCase() : "R"}
                    </Avatar>
                  </TableCell>

                  <TableCell>
                    <Typography
                      sx={{
                        fontWeight: 500,
                        fontSize: "0.875rem !important",
                      }}
                    >
                      {item.name}
                    </Typography>
                  </TableCell>

                  <TableCell align="center">
                    {item?.owner?.fullName || "N/A"}
                  </TableCell>

                  <TableCell align="center">
                    {item?.cuisineType || "N/A"}
                  </TableCell>

                  <TableCell align="center">
                    {item?.address?.city || "N/A"}
                  </TableCell>

                  <TableCell align="center">
                    {getStatusChip(item?.status)}
                  </TableCell>

                  {!isDashboard && (
                    <TableCell align="center">
                      <Stack
                        direction="row"
                        spacing={1}
                        justifyContent="center"
                      >
                        <Button
                          variant="contained"
                          color="success"
                          size="small"
                          onClick={() => handleApprove(item.id)}
                        >
                          Approve
                        </Button>

                        <Button
                          variant="contained"
                          color="error"
                          size="small"
                          onClick={() => handleReject(item.id)}
                        >
                          Reject
                        </Button>
                      </Stack>
                    </TableCell>
                  )}
                </TableRow>
              ))}

              {visibleRequests.length === 0 && !superAdmin?.loading && (
                <TableRow>
                  <TableCell colSpan={7} align="center">
                    No pending restaurant requests found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      <Backdrop
        sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
        open={superAdmin?.loading || false}
      >
        <CircularProgress color="inherit" />
      </Backdrop>
    </Box>
  );
};

export default RestaurantRequestTable;