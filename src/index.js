import "./styles/reset.css";
import "./styles/style.css";
import { getWeatherData } from "./api/weatherAPI.js";

const inPlace = document.querySelector("#inPlace");
const btnSearch = document.querySelector(".btn-search");

btnSearch.addEventListener("click", (e) => {
  const userQuery = inPlace.value;

  getWeatherData(userQuery)
    .then((response) => console.log(response))
    .catch((err) => console.log(err));

  inPlace.value = "";

  e.preventDefault();
});

console.log("It's working");
