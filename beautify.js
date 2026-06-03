"use strict";
// Weight lifting repetition.

for (let rep = 1; rep <= 30; rep++) {
  // console.log(`Lifting weights repetition ${rep}`);
}

for (let food = 1; food <= 10; food++) {
  // const breakFast = "rice"
  const dailyFood = `We had rice as our ${food} meal for the day`;
  // console.log(dailyFood);
}

for (let classNow = 1; classNow <= 5; classNow++) {
  const classVal = "class";
  // console.log(`Bola is in ${classVal} ${classNow}`);
}

// Reading element from an array 1.

const gideonArray = [
  "Gideon",
  "Efosa",
  2026 - 2002,
  "Software developer",
  true,
  "United Kingdom",
  ["Peculiar", "Tope", "Mark", "Temi"],
  { hasBritishPassport: true },
];
// i < gideonArray.length means should loop below the length of the element in the array.

for (let i = 0; i < gideonArray.length; i++) {
  const getInfo = gideonArray[i];
  // console.log(getInfo, typeof gideonArray[i]);
}

// Reading element from an array 2.

const foodArray = [
  "Rice",
  "Beans",
  "Eweud",
  "Gronolla",
  { breakfast: "Bread and Tea" },
  ["Amala", "Salad"],
];

for(let i = 0; i < foodArray.length; i++){
  // const getFoodInfo = foodArray[i]; 
  console.log(foodArray[i]);
}