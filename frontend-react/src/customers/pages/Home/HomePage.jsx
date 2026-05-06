import React, { useEffect } from "react";
import "./HomePage.css";
import MultipleItemsCarousel from "../../components/MultiItemCarousel/MultiItemCarousel";
import RestaurantCard from "../../components/RestarentCard/RestaurantCard";
import WeatherSuggestions from "../../components/Home/WeatherSuggestions";
import { useDispatch, useSelector } from "react-redux";
import { getAllRestaurantsAction } from "../../../State/Customers/Restaurant/restaurant.action";

const HomePage = () => {
  const dispatch = useDispatch();
  const { auth, restaurant } = useSelector((store) => store);

  useEffect(() => {
    const jwt = localStorage.getItem("jwt");

    if (auth.user && jwt) {
      dispatch(getAllRestaurantsAction(jwt));
    }
  }, [auth.user, dispatch]);

  return (
    <div>
      <section className="-z-50 banner relative flex flex-col justify-center items-center">
        <div className="w-[50vw] z-10 text-center">
          <p className="text-2xl lg:text-7xl font-bold z-10 py-5">
            KHUDHA LAGSE
          </p>
          <p className="z-10 text-gray-300 text-xl lg:text-4xl">
            CHOOSE FOODS THAT LOVE YOU BACK !!
          </p>
        </div>

        <div className="cover absolute top-0 left-0 right-0"></div>
        <div className="fadout"></div>
      </section>

      <section className="px-5 lg:px-20 py-8">
        <WeatherSuggestions />
      </section>

      <section className="p-10 lg:py-10 lg:px-20">
        <div>
          <p className="text-2xl font-semibold text-gray-400 py-3 pb-10">
            Top Meals
          </p>
          <MultipleItemsCarousel />
        </div>
      </section>

      <section className="px-5 lg:px-20 pb-10">
        <div>
          <h1 className="text-2xl font-semibold text-gray-400 py-3">
            Order From Our Handpicked Favorites
          </h1>

          <div className="flex flex-wrap items-center justify-around">
            {restaurant?.restaurants?.map((item, i) => (
              <RestaurantCard key={item.id || i} data={item} index={i} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;