import { getUnit } from "../logic/unitHandler.js";

function renderMainInfo(conditions, unit) {
  console.log(conditions);

  const mainInfo = document.createElement("div");
  mainInfo.className = "main-info align-center position-relative";
  mainInfo.innerHTML = `
        <p>${conditions.address}</p>
        <img src="https://placehold.co/200x200" alt="" />
        <p><span>${formatTemp(conditions.temp)}</span>°<span>${getUnit(unit)}</span></p>
        ${checkAlerts(conditions.alerts)}
    `;

  return mainInfo;
}

function checkAlerts(alertsArray) {
  if (alertsArray.length > 0) {
    return '<img class="alert-icon position-absolute" src="https://placehold.co/50x50" alt="" />';
  }
  return "";
}

function renderSecondaryInfo(weatherData, unit) {
  const secondaryInfo = document.createElement("div");
  secondaryInfo.className = "secondary-info";
  secondaryInfo.innerHTML = `
    <ul>
        <li>Rain: <span class="info-data">${weatherData.precipProb}%</span></li>
        <li>Humidity: <span class="info-data">${weatherData.humidity}%</span></li>
        <li>Wind: <span class="info-data">${weatherData.windSpeed}${getUnit(unit, true)}</span></li>
    </ul>
  `;

  return secondaryInfo;
}

function renderComplementaryInfo(weatherData) {
  const complementaryInfo = document.createElement("div");
  complementaryInfo.className = "complementary-info";
  complementaryInfo.innerHTML = `
    <p>${weatherData.conditions}</p>
  `;

  return complementaryInfo;
}

function renderDayTimeline(weatherData, unit) {
  const dayTimeline = document.createElement("div");
  dayTimeline.className = "day-timeline";

  weatherData.forEach((hourTemp) => {
    const timelineSection = document.createElement("div");
    timelineSection.className = "timeline-section";

    timelineSection.innerHTML = `
        <span class="timeline-temp">${formatTemp(hourTemp.temp)}°${getUnit(unit)}</span>
        <span class="timeline-hour">${hourTemp.hour}</span>`;

    dayTimeline.appendChild(timelineSection);
  });

  return dayTimeline;
}

function renderNextDays(weatherData) {
  const nextDaysContainer = document.createElement("div");
  nextDaysContainer.className = "next-days";

  weatherData.forEach((day) => {
    const nextDayCard = document.createElement("div");
    nextDayCard.className = "next-day-card border";
    const formatDay = new Date(day.date).toLocaleDateString("en-US", {
      weekday: "short",
    });

    nextDayCard.innerHTML = `
        <p>${formatDay}</p>
        <img src="https://placehold.co/100x100" alt="" />
        <p><span>${formatTemp(day.tempMin)}°</span>/<span>${formatTemp(day.tempMax)}°</span></p>
    `;

    nextDaysContainer.appendChild(nextDayCard);
  });

  return nextDaysContainer;
}

function formatTemp(temp) {
  return Number(temp.toFixed());
}

export {
  renderMainInfo,
  renderSecondaryInfo,
  renderComplementaryInfo,
  renderDayTimeline,
  renderNextDays,
};
