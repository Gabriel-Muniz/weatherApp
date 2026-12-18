import { getWeatherData } from "../api/weatherAPI.js";

import {
  getComplementaryInfo,
  getMainInfo,
  getSecondaryInfo,
  getHourTimeline,
  getNextDaysInfo,
} from "../logic/processWeather.js";

import {
  renderMainInfo,
  renderSecondaryInfo,
  renderComplementaryInfo,
  renderDayTimeline,
  renderNextDays,
  appendToMainSection,
  cleanMainSection,
  setTranslucentClass,
  setBodyBackground,
  renderLoadingScreen,
} from "../dom/render.js";

const inPlace = document.querySelector("#inPlace");
const btnSearch = document.querySelector(".btn-search");
const unitSelector = document.querySelector(".unit-selector");
const inCondition = document.querySelector("#inCondition");

let isMetric = true;

let lastQueriedLocal;

inCondition.addEventListener("change", changePageStyling);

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

  appendToMainSection(renderLoadingScreen());
  getWeatherData(userQuery, isMetric)
    .then((response) => {
      successfulResponseHandler(response);
    })
    .catch((err) => console.log(err));

  inPlace.value = "";

  e.preventDefault();
};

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

  setTranslucentClass();
};

const toolTipMouseEnter = (e) => {
  const alertList = document.querySelector(".alert-list");

  if (e.target.classList.contains("alert-icon")) {
    alertList.style.display = "block";

    const iconRect = e.target.getBoundingClientRect();
    const listRect = alertList.getBoundingClientRect();

    console.log(iconRect, listRect);

    alertList.style.top = `${iconRect.y - listRect.height - 10}px`;
    alertList.style.left = `${iconRect.x - listRect.width / 2 + iconRect.width / 2}px`;
  }
};

const toolTipMouseOut = (e) => {
  if (e.target.classList.contains("alert-icon")) {
    const alertList = document.querySelector(".alert-list");
    alertList.style.display = "none";
  }
};

function changePageStyling(e) {
  setBodyBackground(e.target.value);
  setTranslucentClass(true);
}

btnSearch.addEventListener("click", searchHandler);

export { successfulResponseHandler, toolTipMouseEnter, toolTipMouseOut };
