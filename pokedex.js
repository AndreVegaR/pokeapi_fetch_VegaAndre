window.onload = () => {
    let botonBuscar = document.getElementById("search-btn");
    botonBuscar.onclick = onClickBuscar;
}

function buscarPokemon(nombreNum, callback) {
    fetch(`https://pokeapi.co/api/v2/pokemon/${nombreNum}`, {
        method: "GET",
        headers: {
            'content-type': 'application/json'
        }
    })
    .then(response => response.json())
    .then(pokemon => callback(pokemon))
    .catch(error => {
        document.getElementsByTagName("h2")[0].innerText = "";
        document.getElementsByTagName("img")[0].src = "https://i.pinimg.com/736x/e4/61/90/e46190ba01520dfdafefa9a582736624.jpg";
        document.getElementById("pokemon-data").innerHTML = "No se pudo obtener el pokemon";
    });
}

function onClickBuscar(evento) {
    let buscador = document.getElementsByName("buscador")[0];
    let textoBuscar = buscador.value.trim().toLowerCase();
    if (textoBuscar !== "") {
        buscarPokemon(textoBuscar, mostrarPokemon);
    }
}

function mostrarPokemon(pokemon) {
    let nombrePokemonElement = document.getElementsByTagName("h2")[0];
    let imgPokemonElement = document.getElementsByTagName("img")[0];
    let dataPokemonElement = document.getElementById("pokemon-data");

    nombrePokemonElement.innerText = pokemon.name;
    let pokemonDefault = pokemon.sprites.front_default;
    let placeholder = "https://placehold.co/600x400";
    imgPokemonElement.src = pokemonDefault === null ? placeholder : pokemonDefault;
    
    const altura = `<div class="data"><span>Altura:</span> ${pokemon.height}</div>`;
    const peso = `<div class="data"><span>Peso:</span> ${pokemon.weight}</div>`;
    const xp = `<div class="data"><span>Experiencia base:</span> ${pokemon.base_experience}</div>`;
    dataPokemonElement.innerHTML = altura + peso + xp;
}