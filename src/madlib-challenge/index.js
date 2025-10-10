// TODO: Import prompt-sync and madlib.js
import madlib from "./madlib.js";
import promptSync from "prompt-sync";  

const prompt = promptSync();  



// TODO: Move the madlib function to its own file: madlib.js
// const madlib = (profession, name, verb, pet, storyContinues) => {
//   console.log(`There once was a ${profession} named ${name}.`);
//   console.log(`Every day, ${name} would practice ${verb} with their pet${pet} by their side.`);

//   if (storyContinues) {
//     console.log(`Suddenly, ${name} discovered a hidden talent that no one knew about, and everything changed!`);
//   } else {
//     console.log(`${name} continued their days peacefully, always practicing ${verb} with their pet ${pet}.`);
//   }

//   console.log('The end.');
// };

// TODO: Replace the hardcoded values with prompt calls
const main = () => {
  const profession = prompt('Choose a profession: ');
const name = prompt('Choose a name: ');
const verb = prompt('Choose a verb: ');
const pet = prompt('Choose a pet: ');

const storyContinuesResponse = prompt('Choose whether the story continues. Y or N: ');
  const storyContinues = storyContinuesResponse.toUpperCase() === 'Y';
  
  madlib(profession, name, verb, pet, storyContinues);
};


main();
