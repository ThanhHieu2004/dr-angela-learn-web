import randomSuperhero from "superheroes";

var superHeroNames = randomSuperhero;
const randomIndex = Math.floor(Math.random() * superHeroNames.length);
const item = superHeroNames[randomIndex];
console.log(`I am ${item}!`)