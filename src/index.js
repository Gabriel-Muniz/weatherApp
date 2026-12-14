import "./styles/reset.css";
import "./styles/style.css";
import { getWeatherData } from "./api/weatherAPI.js";
import {
  renderMainInfo,
  renderSecondaryInfo,
  renderComplementaryInfo,
  renderDayTimeline,
  renderNextDays,
} from "./dom/render.js";
import {
  getComplementaryInfo,
  getMainInfo,
  getSecondaryInfo,
  getHourTimeline,
  getNextDaysInfo,
} from "./logic/processWeather.js";

const inPlace = document.querySelector("#inPlace");
const btnSearch = document.querySelector(".btn-search");

const searchHandler = (e) => {
  const userQuery = inPlace.value;
  let rawData = null;

  getWeatherData(userQuery)
    .then((response) => {
      rawData = response;

      let secondaryData = getSecondaryInfo(rawData);
      appendToMainSection(renderSecondaryInfo(secondaryData));

      let mainData = getMainInfo(rawData);
      appendToMainSection(renderMainInfo(mainData));

      let complementaryData = getComplementaryInfo(rawData);
      appendToMainSection(renderComplementaryInfo(complementaryData));

      let hourTimeline = getHourTimeline(rawData);
      appendToMainSection(renderDayTimeline(hourTimeline));

      let nextWeek = getNextDaysInfo(rawData);
      appendToMainSection(renderNextDays(nextWeek));
    })
    .catch((err) => console.log(err));

  inPlace.value = "";

  e.preventDefault();
};

btnSearch.addEventListener("click", searchHandler);

console.log("It's working");

const appendToMainSection = (component) => {
  const mainSection = document.querySelector("main");

  mainSection.appendChild(component);
};
