traducoes.pt.addPokemonButton = "+ Adicionar Pokémon";
traducoes.en.addPokemonButton = "+ Add Pokémon";
traducoes.es.addPokemonButton = "+ Añadir Pokémon";

traducoes.pt.totalPokemon = "Total de Pokémon:";
traducoes.en.totalPokemon = "Total Pokémon:";
traducoes.es.totalPokemon = "Cantidad de Pokémon:";

function atualizarEstatisticas() {

    const total =
        pokemonsIniciais.length +
        pokemonsAdicionados.length;

    const contador =
        document.getElementById("estatisticas-album");

    if (contador) {
        contador.textContent =
            `${t("totalPokemon")} ${total}`;
    }

}

function atualizarBotaoAdicionar() {

    const botao =
        document.getElementById("abrir-modal-pokemon");

    if (botao) {
        botao.textContent = t("addPokemonButton");
    }

    atualizarEstatisticas();

}

seletorIdioma.addEventListener("change", () => {

    atualizarBotaoAdicionar();

});

atualizarBotaoAdicionar();
