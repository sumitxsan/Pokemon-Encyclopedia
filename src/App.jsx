import React, { useActionState, useEffect, useState } from 'react'
import "./App.css"
import Card from './components/Card';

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
    {filteredPokemon.length > 0 ? (
        filteredPokemon.map((poke) => (
        <Card
        key={poke.name}
        poke={poke}/>  
))) : (
  <div>
  <h2>NOT FOUND!</h2>
  </div>
)}
  </div>
  </>
);
}

export default App