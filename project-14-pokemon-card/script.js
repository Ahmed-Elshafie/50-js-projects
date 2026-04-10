// POKEMON-CARD

const typeColor = {
  bug: '#26de81',
  dragon: '#ffeaa7',
  electric: '#fed330',
  fairy: '#FF0069',
  fighting: '#30336b',
  fire: '#f0932b',
  flying: '#81ecec',
  grass: '#00b894',
  ground: '#EFB549',
  ghost: '#a55eea',
  ice: '#74b9ff',
  normal: '#95afc0',
  poison: '#6c5ce7',
  psychic: '#a29bfe',
  rock: '#2d3436',
  water: '#0190FF',
};

const url = 'https://pokeapi.co/api/v2/pokemon/';
const card = document.getElementById('card');
const btn = document.getElementById('btn');

let getPokeData = () => {
  // Generate a random numbers between 1 and 150
  let id = Math.floor(Math.random() * 150) + 1;
  // Combine the pokemon api url with pokemon id
  const finalUrl = url + id;

  // Fetch generate URL
  fetch(finalUrl)
    .then((response) => response.json())
    .then((data) => {
      generateCard(data);
    });
};

// Generate Card

let generateCard = (data) => {
  // Get necessary dtat and assign it to varaibles
  const hp = data.stats[0].base_stat;
  const imgSrc = data.sprites.other.dream_world.front_default;
  const pokeName = data.name[0].toUpperCase() + data.name.slice(1);
  const stateAttack = data.stats[1].base_stat;
  const stateDefense = data.stats[2].base_stat;
  const stateSpeed = data.stats[5].base_stat;

  // Set themeColor based on pokemon type

  const themeColor = typeColor[data.types[0].type.name];

  card.innerHTML = `
    <p class="hp">
          <span>HP</span>
          ${hp}
        </p>
        <img src=${imgSrc} />
        <h2 class="poke-name">${pokeName}</h2>
        <div class="types">
       
        </div>
        <div class="states">
          <div>
            <h3>${stateAttack}</h3>
            <p>Attack</p>
          </div>
          <div>
            <h3>${stateDefense}</h3>
            <p>Defence</p>
          </div>
          <div>
            <h3>${stateSpeed}</h3>
            <p>Speed</p>
          </div>
        </div>
  `;
  appendTypes(data.types);
  styleCard(themeColor);
};

let appendTypes = (types) => {
  types.forEach((item) => {
    let span = document.createElement('SPAN');
    span.textContent = item.type.name;
    document.querySelector('.types').appendChild(span);
  });
};

let styleCard = (color) => {
  card.style.background = `
  radial-gradient(
    circle at 50% 0%,
    ${color} 40%,#00ffff 36%
  )
`;
  card.querySelectorAll('.types span').forEach((typeColor) => {
    typeColor.style.backgroundColor = color;
  });
};
btn.addEventListener('click', getPokeData);

window.addEventListener('load', getPokeData);
