import { api } from "../../config/api";
import {
  GET_CUSTOMERS_FAILURE,
  GET_CUSTOMERS_REQUEST,
  GET_CUSTOMERS_SUCCESS,

  GET_PENDING_CUSTOMERS_FAILURE,
  GET_PENDING_CUSTOMERS_REQUEST,
  GET_PENDING_CUSTOMERS_SUCCESS,

  GET_PENDING_RESTAURANTS_REQUEST,
  GET_PENDING_RESTAURANTS_SUCCESS,
  GET_PENDING_RESTAURANTS_FAILURE,

  GET_RESTAURANT_OWNERS_REQUEST,
  GET_RESTAURANT_OWNERS_SUCCESS,
  GET_RESTAURANT_OWNERS_FAILURE,

  GET_ADMIN_STATS_REQUEST,
  GET_ADMIN_STATS_SUCCESS,
  GET_ADMIN_STATS_FAILURE,
} from "./superAdmin.actionType";

export const getCustomers = () => {
  return async (dispatch) => {
    dispatch({ type: GET_CUSTOMERS_REQUEST });

    try {
      const { data } = await api.get("/api/super-admin/customers");

      dispatch({
        type: GET_CUSTOMERS_SUCCESS,
        payload: data,
      });

      console.log("super admin customers ", data);
    } catch (error) {
      dispatch({
        type: GET_CUSTOMERS_FAILURE,
        error: error.message,
      });
    }
  };
};

export const getRestaurantOwners = () => {
  return async (dispatch) => {
    dispatch({ type: GET_RESTAURANT_OWNERS_REQUEST });

    try {
      const { data } = await api.get("/api/super-admin/restaurant-owners");

      dispatch({
        type: GET_RESTAURANT_OWNERS_SUCCESS,
        payload: data,
      });

      console.log("super admin restaurant owners ", data);
    } catch (error) {
      dispatch({
        type: GET_RESTAURANT_OWNERS_FAILURE,
        error: error.message,
      });
    }
  };
};

export const getPendingCustomers = () => {
  return async (dispatch) => {
    dispatch({ type: GET_PENDING_CUSTOMERS_REQUEST });

    try {
      const { data } = await api.get("/api/super-admin/pending-owners");

      dispatch({
        type: GET_PENDING_CUSTOMERS_SUCCESS,
        payload: data,
      });

      console.log("super admin pending owners ", data);
    } catch (error) {
      dispatch({
        type: GET_PENDING_CUSTOMERS_FAILURE,
        error: error.message,
      });
    }
  };
};

export const getPendingRestaurants = () => {
  return async (dispatch) => {
    dispatch({ type: GET_PENDING_RESTAURANTS_REQUEST });

    try {
      const { data } = await api.get("/api/super-admin/pending-restaurants");

      dispatch({
        type: GET_PENDING_RESTAURANTS_SUCCESS,
        payload: data,
      });

      console.log("pending restaurants ", data);
    } catch (error) {
      dispatch({
        type: GET_PENDING_RESTAURANTS_FAILURE,
        error: error.message,
      });
    }
  };
};

export const getAdminStats = () => {
  return async (dispatch) => {
    dispatch({ type: GET_ADMIN_STATS_REQUEST });

    try {
      const { data } = await api.get("/api/super-admin/stats");

      dispatch({
        type: GET_ADMIN_STATS_SUCCESS,
        payload: data,
      });

      console.log("admin stats ", data);
    } catch (error) {
      dispatch({
        type: GET_ADMIN_STATS_FAILURE,
        error: error.message,
      });
    }
  };
};

export const approveRestaurant = (id) => {
  return async (dispatch) => {
    try {
      await api.put(`/api/super-admin/restaurants/${id}/approve`);

      dispatch(getPendingRestaurants());
      dispatch(getAdminStats());

      console.log("restaurant approved ", id);
    } catch (error) {
      console.log("approve error ", error);
    }
  };
};

export const rejectRestaurant = (id) => {
  return async (dispatch) => {
    try {
      await api.put(`/api/super-admin/restaurants/${id}/reject`);

      dispatch(getPendingRestaurants());
      dispatch(getAdminStats());

      console.log("restaurant rejected ", id);
    } catch (error) {
      console.log("reject error ", error);
    }
  };
};