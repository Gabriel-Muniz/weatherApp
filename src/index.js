import "./styles/reset.css";
import "./styles/style.css";
import "./styles/weather.css";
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
const unitSelector = document.querySelector(".unit-selector");

let isMetric = true;

let lastQueriedLocal;

unitSelector.addEventListener("click", () => {
  isMetric = !isMetric;

  const unitSelected = unitSelector.querySelector(".unit-selected");
  unitSelected.className = "unit-selected ";
  unitSelected.className += isMetric ? "position-left" : "position-right";

  getWeatherData(lastQueriedLocal, isMetric)
    .then((response) => successfulResponseHandler(response))
    .catch((err) => console.log(err));
});

const searchHandler = (e) => {
  const userQuery = inPlace.value === "" ? undefined : inPlace.value;
  lastQueriedLocal = userQuery;

  getWeatherData(userQuery, isMetric)
    .then((response) => successfulResponseHandler(response))
    .catch((err) => console.log(err));

  inPlace.value = "";

  e.preventDefault();
};

btnSearch.addEventListener("click", searchHandler);

const mainSection = document.querySelector("main");

const successfulResponseHandler = (response) => {
  let rawData = response;
  let secondaryData = getSecondaryInfo(rawData);
  let mainData = getMainInfo(rawData);
  let complementaryData = getComplementaryInfo(rawData);
  let hourTimeline = getHourTimeline(rawData);
  let nextWeek = getNextDaysInfo(rawData);

  cleanMainSection();
  appendToMainSection(renderSecondaryInfo(secondaryData, isMetric));
  appendToMainSection(renderMainInfo(mainData, isMetric));
  appendToMainSection(renderComplementaryInfo(complementaryData));
  appendToMainSection(renderDayTimeline(hourTimeline, isMetric));
  appendToMainSection(renderNextDays(nextWeek));
};

const appendToMainSection = (component) => {
  mainSection.appendChild(component);
};

const cleanMainSection = () => {
  mainSection.innerHTML = "";
};
