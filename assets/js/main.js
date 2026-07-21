const pokemonList = document.getElementById("pokemonList");
const prevButton = document.getElementById("prev");
const nextButton = document.getElementById("next");

const limit = 5;
let offset = 0;

function convertPokemonToLi(pokemon) {
    const types = pokemon.types.map((type) => type.type.name);
    const secondType = types[1]
        ? `<li class="type ${types[1]}">${types[1]}</li>`
        : "";

    return `
        <li class="pokemon ${types[0]}">
            <span class="number">#${String(pokemon.order).padStart(3, "0")}</span>
            <span class="name">${pokemon.name}</span>
            <div class="img-container">
                <ol class="types ${types[0]}">
                    <li class="type ${types[0]}">${types[0]}</li>
                    ${secondType}
                </ol>
                <img class="img" src="${pokemon.sprites.other.dream_world.front_default}" alt="${pokemon.name}" />
            </div>
        </li>
    `;
}

function loadPokemonItens(offset, limit) {
    pokeApi.getPokemons(offset, limit).then((pokemons = []) => {
        pokemonList.innerHTML = pokemons.map(convertPokemonToLi).join("");
    });
}

function nextPage() {
    offset += limit;
    loadPokemonItens(offset, limit);
}

function prevPage() {
    if (offset > 0) {
        offset -= limit;
        loadPokemonItens(offset, limit);
    }
}

nextButton.addEventListener("click", nextPage);
prevButton.addEventListener("click", prevPage);

loadPokemonItens(offset, limit);