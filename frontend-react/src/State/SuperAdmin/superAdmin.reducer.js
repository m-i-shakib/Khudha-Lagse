import * as actionTypes from "./superAdmin.actionType";

const initialState = {
  customers: [],
  restaurantOwners: [],
  pendingCustomers: [],
  pendingRestaurants: [],
  adminStats: {},   // NEW
  loading: false,
  error: null,
};

const superAdminReducer = (state = initialState, action) => {
  switch (action.type) {
    case actionTypes.GET_CUSTOMERS_REQUEST:
    case actionTypes.GET_RESTAURANT_OWNERS_REQUEST:
    case actionTypes.GET_PENDING_CUSTOMERS_REQUEST:
    case actionTypes.GET_PENDING_RESTAURANTS_REQUEST:
    case actionTypes.GET_ADMIN_STATS_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };

    case actionTypes.GET_CUSTOMERS_SUCCESS:
      return {
        ...state,
        loading: false,
        customers: action.payload,
      };

    case actionTypes.GET_RESTAURANT_OWNERS_SUCCESS:
      return {
        ...state,
        loading: false,
        restaurantOwners: action.payload,
      };

    case actionTypes.GET_PENDING_CUSTOMERS_SUCCESS:
      return {
        ...state,
        loading: false,
        pendingCustomers: action.payload,
      };

    case actionTypes.GET_PENDING_RESTAURANTS_SUCCESS:
      return {
        ...state,
        loading: false,
        pendingRestaurants: action.payload,
      };

    case actionTypes.GET_ADMIN_STATS_SUCCESS:
      return {
        ...state,
        loading: false,
        adminStats: action.payload,
      };

    case actionTypes.GET_CUSTOMERS_FAILURE:
    case actionTypes.GET_RESTAURANT_OWNERS_FAILURE:
    case actionTypes.GET_PENDING_CUSTOMERS_FAILURE:
    case actionTypes.GET_PENDING_RESTAURANTS_FAILURE:
    case actionTypes.GET_ADMIN_STATS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.error,
      };

    default:
      return state;
  }
};

export default superAdminReducer;