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
const unitSelector = document.querySelector(".unit-selector");

let isMetric = true;

let lastQueriedLocal = null;

unitSelector.addEventListener("click", (e) => {
  isMetric = !isMetric;

  const unitSelected = unitSelector.querySelector(".unit-selected");
  unitSelected.className = "unit-selected ";
  unitSelected.className += isMetric ? "position-left" : "position-right";

  if (!lastQueriedLocal) return;

  getWeatherData(lastQueriedLocal, isMetric)
    .then((response) => successfulResponseHandler(response))
    .catch((err) => console.log(err));
});

const searchHandler = (e) => {
  const userQuery = inPlace.value;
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

  cleanMainSection();

  let secondaryData = getSecondaryInfo(rawData);
  appendToMainSection(renderSecondaryInfo(secondaryData, isMetric));

  let mainData = getMainInfo(rawData);
  appendToMainSection(renderMainInfo(mainData, isMetric));

  let complementaryData = getComplementaryInfo(rawData);
  appendToMainSection(renderComplementaryInfo(complementaryData));

  let hourTimeline = getHourTimeline(rawData);
  appendToMainSection(renderDayTimeline(hourTimeline, isMetric));

  let nextWeek = getNextDaysInfo(rawData);
  appendToMainSection(renderNextDays(nextWeek));
};

const appendToMainSection = (component) => {
  mainSection.appendChild(component);
};

const cleanMainSection = () => {
  mainSection.innerHTML = "";
};
