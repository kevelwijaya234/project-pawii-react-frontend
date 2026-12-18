import React from "react";
import { useRouteLoaderData } from "react-router";

const Home = () => {
  const { currentUser } = useRouteLoaderData("root-user");
  const fakultas = data?.fakultas ?? [];
  {
    JSON.stringify(currentUser);
  }
  return (
    <div>
      <h1 className="p-5 ">Selamat datang {currentUser.username}</h1>
      <h1 className="p-5 ">Ini adalah halaman Home</h1>
      <ul>
        {fakultas.map((item) => (
          <li key={item._id}>{item.nama || item.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default Home;
