import React from "react";

const weatherPlaceholder = async () => {
  const apiKey = "2967cbd44ab444cb937185746233007";
  const baseUrl = "https://api.weatherapi.com/v1/current.json";

  const res = await fetch(`${baseUrl}?key=${apiKey}&q=cairo`, {
      cache: "force-cache",
      next: { revalidate: 60 },
  });

  const data = await res.json();
    return (
      <>
        <div className="container flex justify-center mt-3">
          <div className="bg-slate-100 p-4 rounded-md shadow-md w-70">
            <h1>Current Weather in Cairo</h1>
            <p>Temperature: {data.current.temp_c}°C</p>
            <p>Condition: {data.current.condition.text}</p>
            <img
              src={data.current.condition.icon}
              alt={data.current.condition.text}
            />
          </div>
        </div>
      </>
    );
};

export default weatherPlaceholder;
