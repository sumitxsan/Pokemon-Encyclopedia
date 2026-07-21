import React from "react";

function Card({ poke }) {
  const id = poke.url.split("/")[6];

  return (
    <div className="card">
      <h3>{poke.name}</h3>

      <img
        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`}
        alt={poke.name}
      />
    </div>
  );
}

export default Card;