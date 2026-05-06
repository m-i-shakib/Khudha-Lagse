import { api } from "../../../config/api";
import {
  findCartFailure,
  findCartRequest,
  findCartSuccess,
  getAllCartItemsFailure,
  getAllCartItemsRequest,
  getAllCartItemsSuccess,
} from "./ActionCreators";
import {
  ADD_ITEM_TO_CART_FAILURE,
  ADD_ITEM_TO_CART_REQUEST,
  ADD_ITEM_TO_CART_SUCCESS,
  CLEARE_CART_FAILURE,
  CLEARE_CART_REQUEST,
  CLEARE_CART_SUCCESS,
  REMOVE_CARTITEM_FAILURE,
  REMOVE_CARTITEM_REQUEST,
  REMOVE_CARTITEM_SUCCESS,
  UPDATE_CARTITEM_FAILURE,
  UPDATE_CARTITEM_REQUEST,
  UPDATE_CARTITEM_SUCCESS,
} from "./ActionTypes";

export const findCart = (token) => {
  return async (dispatch) => {
    dispatch(findCartRequest());
    try {
      const response = await api.get(`/api/cart`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      dispatch(findCartSuccess(response.data));
    } catch (error) {
      console.log("find cart error ", error);
      dispatch(findCartFailure(error));
    }
  };
};

export const getAllCartItems = (reqData) => {
  return async (dispatch) => {
    dispatch(getAllCartItemsRequest());
    try {
      // backend এ আলাদা /api/carts/{id}/items endpoint নাই
      // তাই full cart এনে items use করবো
      const response = await api.get(`/api/cart`, {
        headers: {
          Authorization: `Bearer ${reqData.token}`,
        },
      });
      dispatch(getAllCartItemsSuccess(response.data.items || []));
    } catch (error) {
      console.log("get all cart items error ", error);
      dispatch(getAllCartItemsFailure(error));
    }
  };
};

export const addItemToCart = (reqData) => {
  return async (dispatch) => {
    dispatch({ type: ADD_ITEM_TO_CART_REQUEST });
    try {
      const { data } = await api.post(`/api/cart/items`, reqData.cartItem, {
        headers: {
          Authorization: `Bearer ${reqData.token}`,
        },
      });

      console.log("add item to cart ", data);
      dispatch({ type: ADD_ITEM_TO_CART_SUCCESS, payload: data });

      // add হওয়ার পরে cart refresh
      dispatch(findCart(reqData.token));
    } catch (error) {
      console.log("catch error ", error);
      dispatch({
        type: ADD_ITEM_TO_CART_FAILURE,
        payload: error.response?.data?.message || error.message,
      });
    }
  };
};

export const updateCartItem = (reqData) => {
  return async (dispatch) => {
    dispatch({ type: UPDATE_CARTITEM_REQUEST });
    try {
      const { data } = await api.put(`/api/cart/items/quantity`, reqData.data, {
        headers: {
          Authorization: `Bearer ${reqData.jwt}`,
        },
      });

      console.log("update cartItem ", data);
      dispatch({ type: UPDATE_CARTITEM_SUCCESS, payload: data });

      dispatch(findCart(reqData.jwt));
    } catch (error) {
      console.log("catch error ", error);
      dispatch({
        type: UPDATE_CARTITEM_FAILURE,
        payload: error.response?.data?.message || error.message,
      });
    }
  };
};

export const removeCartItem = ({ cartItemId, jwt }) => {
  return async (dispatch) => {
    dispatch({ type: REMOVE_CARTITEM_REQUEST });
    try {
      await api.delete(`/api/cart/items/${cartItemId}`, {
        headers: {
          Authorization: `Bearer ${jwt}`,
        },
      });

      console.log("remove cartItem ", cartItemId);
      dispatch({ type: REMOVE_CARTITEM_SUCCESS, payload: cartItemId });

      dispatch(findCart(jwt));
    } catch (error) {
      console.log("catch error ", error);
      dispatch({
        type: REMOVE_CARTITEM_FAILURE,
        payload: error.response?.data?.message || error.message,
      });
    }
  };
};

export const clearCartAction = () => {
  return async (dispatch) => {
    dispatch({ type: CLEARE_CART_REQUEST });
    try {
      const jwt = localStorage.getItem("jwt");

      const { data } = await api.delete(`/api/cart/clear`, {
        headers: {
          Authorization: `Bearer ${jwt}`,
        },
      });

      dispatch({ type: CLEARE_CART_SUCCESS, payload: data });
      console.log("clear cart ", data);

      dispatch(findCart(jwt));
    } catch (error) {
      console.log("catch error ", error);
      dispatch({
        type: CLEARE_CART_FAILURE,
        payload: error.response?.data?.message || error.message,
      });
    }
  };
};