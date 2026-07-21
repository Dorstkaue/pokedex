const detailsContainer = document.getElementById("pokemonDetails");

const params = new URLSearchParams(window.location.search);
const pokemonId = params.get("id");

if (!pokemonId) {
    detailsContainer.innerHTML = "<p>Pokemon não encontrado.</p>";
} else {
    pokeApi.getPokemonById(pokemonId).then((pokemon) => {
        if (!pokemon) {
            detailsContainer.innerHTML = "<p>Não foi possível carregar o Pokémon.</p>";
            return;
        }

        const types = pokemon.types.map((type) => type.type.name).join(" / ");
        const stats = pokemon.stats
            .map((stat) => `<li><strong>${stat.stat.name}:</strong> <span>${stat.base_stat}</span></li>`)
            .join("");

        detailsContainer.innerHTML = `
            <div class="pokemon pokemon-detail ${pokemon.types[0].type.name}">
                <span class="number">#${String(pokemon.order).padStart(3, "0")}</span>
                <span class="name">${pokemon.name}</span>
                <div class="img-container">
                    <img class="img" src="${pokemon.sprites.other.dream_world.front_default}" alt="${pokemon.name}" />
                </div>
                <p><strong>Tipo:</strong> <span>${types}</span></p>
                <p><strong>Altura:</strong> <span>${pokemon.height}</span></p>
                <p><strong>Peso:</strong> <span>${pokemon.weight}</span></p>
                <ul class="stats-list">
                    ${stats}
                </ul>
            </div>
        `;
    });
}
