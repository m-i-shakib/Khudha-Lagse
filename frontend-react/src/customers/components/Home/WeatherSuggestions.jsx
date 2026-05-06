import React, { useEffect, useState } from "react";
import axios from "axios";

const WeatherSuggestions = () => {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchWeatherSuggestions = async () => {
      if (!navigator.geolocation) {
        setError("Location is not supported by your browser");
        setLoading(false);
        return;
      }

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            const currentHour = new Date().getHours();

            const res = await axios.get(
              `http://localhost:5454/api/weather/recommend?lat=${lat}&lon=${lon}&hour=${currentHour}`
            );

            const foodData = Array.isArray(res.data) ? res.data : [];
            setFoods(foodData);

            if (currentHour >= 6 && currentHour < 12) {
              setMessage("Good morning! Here are some perfect foods for your current weather.");
            } else if (currentHour >= 12 && currentHour < 18) {
              setMessage("Good afternoon! Try these foods based on your local weather.");
            } else if (currentHour >= 18 && currentHour < 24) {
              setMessage("Good evening! These foods match your weather and time.");
            } else {
              setMessage("Late night cravings? Here are some smart suggestions for you.");
            }
          } catch (err) {
            console.error("Weather suggestion error:", err);
            setError("Could not load live weather suggestions");
          } finally {
            setLoading(false);
          }
        },
        (geoError) => {
          console.error("Geolocation error:", geoError);
          setError("Location permission denied or unavailable");
          setLoading(false);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0,
        }
      );
    };

    fetchWeatherSuggestions();
  }, []);

  if (loading) {
    return (
      <p className="text-center py-6 text-white">
        Loading live weather and time based suggestions...
      </p>
    );
  }

  if (error) {
    return <p className="text-center py-6 text-red-500">{error}</p>;
  }

  if (!foods.length) {
    return <p className="text-center py-6 text-gray-400">No suggestions found</p>;
  }

  return (
    <div className="px-5 py-8">
      <h2 className="text-2xl font-bold mb-2 text-white">
        Live Weather & Time Based Suggestions
      </h2>

      <p className="text-gray-400 mb-5">{message}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {foods.map((item) => (
          <div
            key={item.id}
            className="bg-[#1f1f1f] rounded-xl overflow-hidden shadow-lg"
          >
            <img
              src={item.images?.[0] || "https://via.placeholder.com/400x300?text=Food"}
              alt={item.name || "Food"}
              className="w-full h-48 object-cover"
            />

            <div className="p-4">
              <h3 className="text-lg font-semibold text-white">
                {item.name || "Unnamed Food"}
              </h3>

              <p className="text-sm text-gray-400 mt-2">
                {item.description
                  ? item.description.length > 80
                    ? `${item.description.substring(0, 80)}...`
                    : item.description
                  : "No description available"}
              </p>

              <p className="text-pink-500 font-bold mt-3">
                ৳{item.price ?? 0}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeatherSuggestions;