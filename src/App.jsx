import React, { useActionState, useEffect, useState } from 'react'
import "./App.css"


function App() {

const [pokemon, setPokemon] = useState([]);
const [search, setSearch] = useState("");
useEffect(() => {

  const showPokemon = async () => {
    const api = await fetch("https://pokeapi.co/api/v2/pokemon?limit=200");
    const response = await api.json();
    console.log(response);
    setPokemon(response.results);
  }

  showPokemon();
}, []);

const filteredPokemon = pokemon.filter((poke) =>
  poke.name.toLowerCase().includes(search.toLowerCase())
);

return(
  <>
  <div className='searchContainer'>
    <h1>Pokemon Encyclopedia</h1>
  <input
      className='search'
      type="text"
      placeholder="Search Pokemon..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  </div>
  <div className='container'>
      {filteredPokemon.map((poke) => {
  const id = poke.url.split("/")[6];

  return (
    <div key={id} className='card'>
      <h3>{poke.name}</h3>
      <img
        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`}
        alt={poke.name}
      />
    </div>
  );
})}
  </div>
  </>
);
}

export default App