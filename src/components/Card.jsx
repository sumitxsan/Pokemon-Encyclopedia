import React, { useState, useEffect } from "react";
import { motion } from "motion/react";

function Card({ poke }) {
  const id = poke.url.split("/")[6];
  const [hover, setHover] = useState(false);
  const [details, setDetails] = useState(null);

   useEffect(() => {
    fetch(poke.url)
      .then(res => res.json())
      .then(data => setDetails(data));
  }, [poke.url]);

  return (
  <motion.div
    className="card"
    animate={{ rotateY: hover ? 180 : 0 }}
    transition={{ duration: 0.5 }}
    onMouseEnter={() => setHover(true)}
    onMouseLeave={() => setHover(false)}
  >
    <motion.div
      animate={{ rotateY: hover ? 180 : 0 }}
      transition={{ duration: 0.1 }}
    >
        {!hover ? (
          <>
            <h3>{poke.name}</h3>

            <img
              src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`}
              alt={poke.name}
            />
          </>
        ) : (
          <>
            <p>Name: {poke.name}</p>
            <p>Height: {details?.height}</p>
            <p>Weight: {details?.weight}</p>
          </>
        )}
    </motion.div>
  </motion.div>
  );
}

export default Card;