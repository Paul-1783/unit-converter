/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

const convertButton = document.querySelector("button");
const originalEntry = document.querySelector("input");
const lengthEntry = document.querySelector("section:nth-of-type(1) p");
const volumeEntry = document.querySelector("section:nth-of-type(2) p");
const weightEntry = document.querySelector("section:nth-of-type(3) p");

convertButton.addEventListener("click", () => {
  const meter = originalEntry.value;
  const feet = (meter * 3.281).toFixed(3);
  const liters = originalEntry.value;
  const gallons = (liters * 0.264).toFixed(3);
  const kilograms = originalEntry.value;
  const pounds = kilograms * (2.204).toFixed(3);

  lengthEntry.textContent = "";
  volumeEntry.textContent = "";
  weightEntry.textContent = "";
  lengthEntry.textContent = `${meter} meter = ${feet} feet | ${feet} feet = ${meter} meter`;
  volumeEntry.textContent = `${liters} liters = ${gallons} gallons | ${gallons} gallons = ${liters} liter`;
  weightEntry.textContent = `${kilograms} kilogram = ${pounds} pound | ${pounds} pound = ${kilograms} kilogram`;
});
