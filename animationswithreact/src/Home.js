import React from "react";

function Home({ username }) {
  const services = [
    "gayatri",
    "sai",
    "yasaswini",
    "ishu",
  ];

  return (
    <div className="home">
<div className="welcome">
  Welcome <span>{username}</span>
</div>

      <div className="cards">
        {services.map((service, index) => (
          <div className="card" key={index}>
            {service}
          </div>
        ))}
      </div>a
    </div>
  );
}

export default Home;