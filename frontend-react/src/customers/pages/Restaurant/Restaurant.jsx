import React, { useCallback, useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  Backdrop,
  Box,
  Button,
  CircularProgress,
  Divider,
  FormControl,
  FormControlLabel,
  Grid,
  MenuItem,
  Radio,
  RadioGroup,
  Rating,
  TextField,
  Typography,
} from "@mui/material";
import axios from "axios";
import MenuItemCard from "../../components/MenuItem/MenuItemCard";
import { useDispatch, useSelector } from "react-redux";
import {
  getRestaurantById,
  getRestaurantsCategory,
} from "../../../State/Customers/Restaurant/restaurant.action";
import { getMenuItemsByRestaurantId } from "../../../State/Customers/Menu/menu.action";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import TodayIcon from "@mui/icons-material/Today";

const foodTypes = [
  { label: "All", value: "all" },
  { label: "Vegetarian Only", value: "vegetarian" },
  { label: "Non-Vegetarian Only", value: "non_vegetarian" },
  { label: "Seasonal", value: "seasonal" },
];

const Restaurant = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const { id } = useParams();

  const { restaurant, menu, auth } = useSelector((store) => store);

  const decodedQueryString = decodeURIComponent(location.search);
  const searchParams = new URLSearchParams(decodedQueryString);
  const foodType = searchParams.get("food_type");
  const foodCategory = searchParams.get("food_category");

  const jwt = auth?.jwt || localStorage.getItem("jwt");

  const [reviews, setReviews] = useState([]);
  const [reviewLoading, setReviewLoading] = useState(false);
  const [reviewSubmitting, setReviewSubmitting] = useState(false);

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [selectedFoodId, setSelectedFoodId] = useState("");

  const loadReviews = useCallback(async () => {
    try {
      setReviewLoading(true);
      const res = await axios.get(
        `http://localhost:5454/api/reviews/restaurant/${id}`
      );
      setReviews(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error("Failed to load reviews:", error);
      setReviews([]);
    } finally {
      setReviewLoading(false);
    }
  }, [id]);

  useEffect(() => {
    dispatch(
      getRestaurantById({
        jwt,
        restaurantId: id,
      })
    );

    dispatch(
      getMenuItemsByRestaurantId({
        jwt,
        restaurantId: id,
        seasonal: foodType === "seasonal",
        vegetarian: foodType === "vegetarian",
        nonveg: foodType === "non_vegetarian",
        foodCategory: foodCategory || "",
      })
    );

    dispatch(getRestaurantsCategory({ restaurantId: id, jwt }));
    loadReviews();
  }, [dispatch, id, foodType, foodCategory, jwt, loadReviews]);

  const handleFilter = (e) => {
    const params = new URLSearchParams(location.search);

    if (e.target.value === "all") {
      params.delete(e.target.name);

      if (e.target.name === "food_type") {
        params.delete("food_category");
      }
    } else {
      params.set(e.target.name, e.target.value);
    }

    const query = params.toString();
    navigate({ search: query ? `?${query}` : "" });
  };

  const handleSubmitReview = async () => {
    if (!jwt) {
      alert("Please login first to submit a review");
      return;
    }

    if (!rating) {
      alert("Please select a rating");
      return;
    }

    if (!comment.trim()) {
      alert("Please write a comment");
      return;
    }

    try {
      setReviewSubmitting(true);

      const payload = {
        restaurantId: Number(id),
        foodId: selectedFoodId ? Number(selectedFoodId) : null,
        rating,
        comment,
      };

      await axios.post("http://localhost:5454/api/reviews", payload, {
        headers: {
          Authorization: `Bearer ${jwt}`,
        },
      });

      setRating(0);
      setComment("");
      setSelectedFoodId("");
      await loadReviews();
      alert("Review submitted successfully");
    } catch (error) {
      console.error("Review submit failed:", error);
      alert(
        error?.response?.data?.message || "Could not submit review right now"
      );
    } finally {
      setReviewSubmitting(false);
    }
  };

  return (
    <>
      <div className="px-5 lg:px-20">
        <section>
          <h3 className="text-gray-500 py-2 mt-10">
            Home/{restaurant.restaurant?.address?.country}/
            {restaurant.restaurant?.name}/{restaurant.restaurant?.id}/Order
            Online
          </h3>

          <div>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <img
                  className="w-full h-[40vh] object-cover"
                  src={restaurant.restaurant?.images?.[0]}
                  alt=""
                />
              </Grid>

              <Grid item xs={12} lg={6}>
                <img
                  className="w-full h-[40vh] object-cover"
                  src={restaurant.restaurant?.images?.[1]}
                  alt=""
                />
              </Grid>

              <Grid item xs={12} lg={6}>
                <img
                  className="w-full h-[40vh] object-cover"
                  src={restaurant.restaurant?.images?.[2]}
                  alt=""
                />
              </Grid>
            </Grid>
          </div>

          <div className="pt-3 pb-5">
            <h1 className="text-4xl font-semibold">
              {restaurant.restaurant?.name}
            </h1>

            <p className="text-gray-500 mt-1">
              {restaurant.restaurant?.description}
            </p>

            <div className="space-y-3 mt-3">
              <p className="text-gray-500 flex items-center gap-3">
                <LocationOnIcon />
                <span>{restaurant.restaurant?.address?.streetAddress}</span>
              </p>

              <p className="flex items-center gap-3 text-gray-500">
                <TodayIcon />
                <span className="text-orange-300">
                  {restaurant.restaurant?.openingHours} (Today)
                </span>
              </p>
            </div>
          </div>
        </section>

        <Divider />

        <section className="pt-[2rem] lg:flex relative">
          <div className="space-y-10 lg:w-[20%] filter">
            <div className="box space-y-5 lg:sticky top-28">
              <div>
                <Typography sx={{ paddingBottom: "1rem" }} variant="h5">
                  Food Type
                </Typography>

                <FormControl className="py-10 space-y-5" component="fieldset">
                  <RadioGroup
                    name="food_type"
                    value={foodType || "all"}
                    onChange={handleFilter}
                  >
                    {foodTypes.map((item, index) => (
                      <FormControlLabel
                        key={index}
                        value={item.value}
                        control={<Radio />}
                        label={item.label}
                        sx={{ color: "gray" }}
                      />
                    ))}
                  </RadioGroup>

                  <Divider />

                  <Typography sx={{ paddingBottom: "1rem" }} variant="h5">
                    Food Category
                  </Typography>

                  <RadioGroup
                    name="food_category"
                    value={foodCategory || "all"}
                    onChange={handleFilter}
                  >
                    <FormControlLabel
                      value="all"
                      control={<Radio />}
                      label="All"
                      sx={{ color: "gray" }}
                    />

                    {restaurant?.categories?.map((item, index) => (
                      <FormControlLabel
                        key={index}
                        value={item.name}
                        control={<Radio />}
                        label={item.name}
                        sx={{ color: "gray" }}
                      />
                    ))}
                  </RadioGroup>
                </FormControl>
              </div>
            </div>
          </div>

          <div className="lg:w-[80%] space-y-5 lg:pl-10">
            {menu?.menuItems?.map((item) => (
              <MenuItemCard key={item.id} item={item} />
            ))}
          </div>
        </section>

        <Divider sx={{ my: 4 }} />

        <section className="py-6">
          <Typography variant="h4" sx={{ mb: 3 }}>
            Customer Reviews
          </Typography>

          <Box
            sx={{
              background: "#1f1f1f",
              padding: "24px",
              borderRadius: "16px",
              mb: 4,
            }}
          >
            <Typography variant="h6" sx={{ mb: 2, color: "white" }}>
              Write a Review
            </Typography>

            <Box sx={{ mb: 2 }}>
              <Typography sx={{ mb: 1, color: "#ccc" }}>Rating</Typography>
              <Rating
                value={rating}
                onChange={(event, newValue) => setRating(newValue || 0)}
              />
            </Box>

            <TextField
              select
              fullWidth
              label="Select Food Item (Optional)"
              value={selectedFoodId}
              onChange={(e) => setSelectedFoodId(e.target.value)}
              sx={{ mb: 2 }}
            >
              <MenuItem value="">General Restaurant Review</MenuItem>
              {menu?.menuItems?.map((item) => (
                <MenuItem key={item.id} value={item.id}>
                  {item.name}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              fullWidth
              multiline
              rows={4}
              label="Write your comment"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              sx={{ mb: 2 }}
            />

            <Button
              variant="contained"
              onClick={handleSubmitReview}
              disabled={reviewSubmitting}
            >
              {reviewSubmitting ? "Submitting..." : "Submit Review"}
            </Button>
          </Box>

          <Box className="space-y-4">
            {reviewLoading ? (
              <p className="text-gray-400">Loading reviews...</p>
            ) : reviews.length === 0 ? (
              <p className="text-gray-400">No reviews yet.</p>
            ) : (
              reviews.map((review) => (
                <Box
                  key={review.id}
                  sx={{
                    background: "#1f1f1f",
                    padding: "20px",
                    borderRadius: "16px",
                    mb: 2,
                  }}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2">
                    <div>
                      <Typography sx={{ color: "white", fontWeight: 600 }}>
                        {review.customer?.fullName || "Anonymous User"}
                      </Typography>

                      {review.food?.name && (
                        <Typography sx={{ color: "#f472b6", fontSize: "14px" }}>
                          Reviewed Food: {review.food.name}
                        </Typography>
                      )}
                    </div>

                    <div>
                      <Rating value={review.rating || 0} readOnly />
                    </div>
                  </div>

                  <Typography sx={{ color: "#d1d5db", mt: 2 }}>
                    {review.comment}
                  </Typography>

                  <Typography
                    sx={{ color: "#9ca3af", mt: 1, fontSize: "13px" }}
                  >
                    {review.createdAt
                      ? new Date(review.createdAt).toLocaleString()
                      : ""}
                  </Typography>
                </Box>
              ))
            )}
          </Box>
        </section>
      </div>

      <Backdrop
        sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
        open={menu.loading || restaurant.loading}
      >
        <CircularProgress color="inherit" />
      </Backdrop>
    </>
  );
};

export default Restaurant;