const offset = 0;
const limit = 10;
const url = "https://pokeapi.co/api/v2/pokemon?offset=" + offset + "&limit=" + limit;

function convertPokemonToLi(pokemon) {
    return `<li class="pokemon-name">
                    <span class="number">#${pokemon.order}</span>
                    <span class="name">${pokemon.name}</span>
                    <div class="img-container">
                        <ol class="types">
                            <li class="type">${pokemon.types[0].type.name}</li>
                            <li class="type">${pokemon.types[1]?.type.name || ''}</li>
                        </ol>
                        <img class="img" src="${pokemon.sprites.other.dream_world.front_default}" alt="${pokemon.name}"/>
                    </div>
                </li> `;
}

const pokemonList = document.getElementById("pokemonList");

pokeApi.getPokemons().then((pokemons = []) => {
    pokemonList.innerHTML = pokemons.map(convertPokemonToLi).join("");
})