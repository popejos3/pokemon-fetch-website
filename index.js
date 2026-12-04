async function fetchData(){

    try{
        const pokemonName = document.getElementById("pokemonName").value.toLowerCase();
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);

        if (!response.ok) {
            throw new Error("Could not fetch Pokemon");
        }

        const data = await response.json();
        const pokemonSprite = data.sprites.front_default;
        const imgElement = document.getElementById("pokemonSprite");
        const pokemonTitle = data.name.charAt(0).toUpperCase() + data.name.slice(1);
        const pokemonHeight = data.height;
        const pokemonWeight = data.weight;
        const pokemonId = data.id;
        const pokemonTypes = data.types.map(typeInfo => typeInfo.type.name);
        const pokemonStats = data.stats.map(statInfo => ({
            name: statInfo.stat.name,
            value: statInfo.base_stat
        }));
        const pokemonAbilities = data.abilities.map(abilityInfo => abilityInfo.ability.name);
        const pokemonExperience = data.base_experience;

        document.getElementById("pokemonTitle").textContent = pokemonTitle;
        document.getElementById("pokemonId").textContent = `#${pokemonId.toString().padStart(3, '0')}`;
        document.getElementById("pokemonHeight").textContent = `Height: ${pokemonHeight / 10} m`;
        document.getElementById("pokemonWeight").textContent = `Weight: ${pokemonWeight / 10} kg`;
        document.getElementById("pokemonAbilities").textContent = `Abilities: ${pokemonAbilities.join(", ")}`;
        document.getElementById("pokemonStats").innerHTML = pokemonStats.map(stat => `<p>${stat.name}: ${stat.value}</p>`).join("");
        document.getElementById("pokemonExperience").textContent = `Base Experience: ${pokemonExperience}`;

        const typesContainer = document.getElementById("pokemonTypes");
        typesContainer.innerHTML = "";
        pokemonTypes.forEach(type => {
            const typeElement = document.createElement("span");
            typeElement.textContent = type;
            typeElement.classList.add("type");
            typesContainer.appendChild(typeElement);
        });

        imgElement.src = pokemonSprite
        imgElement.style.display = "block"
        console.log(data);
    }
    catch(error){
        console.error(error);
    }

}