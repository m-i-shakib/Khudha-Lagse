import {
  Avatar,
  Backdrop,
  Box,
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
} from "@mui/material";
import React from "react";
import { useSelector } from "react-redux";

const RestaurantTable = ({ isDashboard = false, name }) => {
  const { restaurant } = useSelector((store) => store);

  const restaurants = restaurant?.restaurants || [];
  const visibleRestaurants = isDashboard ? restaurants.slice(0, 7) : restaurants;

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
          <Table aria-label="super admin restaurants table">
            <TableHead>
              <TableRow>
                <TableCell>Banner</TableCell>
                <TableCell>Name</TableCell>
                <TableCell align="center">Owner</TableCell>
                <TableCell align="center">Cuisine Type</TableCell>
                <TableCell align="center">Location</TableCell>
                {!isDashboard && <TableCell align="center">Contact</TableCell>}
              </TableRow>
            </TableHead>

            <TableBody>
              {visibleRestaurants.map((item) => (
                <TableRow
                  hover
                  key={item.id}
                  sx={{ "&:last-of-type td, &:last-of-type th": { border: 0 } }}
                >
                  <TableCell>
                    <Avatar
                      alt={item.name || "Restaurant"}
                      src={item?.images?.[0] || item?.imageUrl || ""}
                    >
                      {item.name ? item.name.charAt(0).toUpperCase() : "R"}
                    </Avatar>
                  </TableCell>

                  <TableCell
                    sx={{ py: (theme) => `${theme.spacing(0.5)} !important` }}
                  >
                    <Box sx={{ display: "flex", flexDirection: "column" }}>
                      <Typography
                        sx={{
                          fontWeight: 500,
                          fontSize: "0.875rem !important",
                        }}
                      >
                        {item.name}
                      </Typography>
                    </Box>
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

                  {!isDashboard && (
                    <TableCell align="center">
                      {item?.email || item?.owner?.email || item?.mobile || "N/A"}
                    </TableCell>
                  )}
                </TableRow>
              ))}

              {visibleRestaurants.length === 0 && !restaurant?.loading && (
                <TableRow>
                  <TableCell colSpan={6} align="center">
                    No restaurants found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      <Backdrop
        sx={{ color: "#fbf7f7", zIndex: (theme) => theme.zIndex.drawer + 1 }}
        open={restaurant?.loading || false}
      >
        <CircularProgress color="inherit" />
      </Backdrop>
    </Box>
  );
};

export default RestaurantTable;