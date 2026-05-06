import React from "react";
import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import DeleteIcon from "@mui/icons-material/Delete";
import { Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteRestaurant,
  updateRestaurantStatus,
} from "../../State/Customers/Restaurant/restaurant.action";

export default function RestaurantCard({ item }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { auth } = useSelector((store) => store);

  const jwt = auth?.jwt || localStorage.getItem("jwt");

  const handleDeleteRestaurant = () => {
    dispatch(
      deleteRestaurant({
        restaurantId: item.id,
        jwt,
      })
    );
  };

  const handleUpdateRestaurantStatus = () => {
    dispatch(
      updateRestaurantStatus({
        restaurantId: item.id,
        jwt,
      })
    );
  };

  return (
    <Card sx={{ maxWidth: 345, m: "1rem" }}>
      <CardHeader
        avatar={
          <Avatar
            sx={{ bgcolor: "#e91e63", color: "white" }}
            aria-label="recipe"
          >
            Z
          </Avatar>
        }
        action={
          <IconButton aria-label="settings">
            <MoreVertIcon />
          </IconButton>
        }
        title={item?.name}
        subheader={item?.open ? "Restaurant is Open" : "Restaurant is Closed"}
      />

      <img
        className="h-[17rem] w-full object-cover"
        src={item?.images?.[0] || item?.imageUrl}
        alt={item?.name || "restaurant"}
      />

      <CardContent>
        <Typography variant="body2" color="text.secondary">
          {item?.description
            ? item.description
            : "Restaurant information is available here."}
        </Typography>
      </CardContent>

      <CardActions disableSpacing>
        <div className="flex w-full items-center justify-between">
          <div>
            <IconButton onClick={handleDeleteRestaurant} aria-label="delete">
              <DeleteIcon />
            </IconButton>
          </div>

          <div>
            <Button
              color={item?.open ? "warning" : "success"}
              onClick={handleUpdateRestaurantStatus}
            >
              {item?.open ? "Close" : "Open"}
            </Button>
          </div>

          <div>
            <Button
              size="small"
              onClick={() => navigate(`/admin/restaurants/${item.id}`)}
            >
              Dashboard
            </Button>
          </div>
        </div>
      </CardActions>
    </Card>
  );
}