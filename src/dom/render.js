import { getUnit } from "../logic/unitHandler.js";
import { toolTipMouseEnter, toolTipMouseOut } from "./events.js";
import photoCredits from "../utils/photos.json";

function renderMainInfo(conditions, unit) {
  const mainInfo = document.createElement("div");
  mainInfo.className = "main-info translucent";

  const localAddress = document.createElement("p");
  localAddress.textContent = conditions.address;
  localAddress.className = "local-address";

  const weatherIcon = document.createElement("img");
  setIconPath(conditions.icon, weatherIcon);
  weatherIcon.className = "weather-icon main-weather-icon";

  const paraTemp = document.createElement("p");
  paraTemp.className = "output-current-temp";

  const tempSpan = document.createElement("span");
  tempSpan.textContent = formatTemp(conditions.temp);
  tempSpan.className = "bold-text";

  const unitSpan = document.createElement("span");
  unitSpan.textContent = "°" + getUnit(unit);

  paraTemp.append(tempSpan, unitSpan);

  mainInfo.append(localAddress, weatherIcon, paraTemp);

  const isThereAlerts = checkAlerts(conditions.alerts);

  if (isThereAlerts) {
    mainInfo.append(getAlerts(conditions.alerts));
  }

  setBodyBackground(conditions.icon);
  return mainInfo;
}

async function setIconPath(icon, imgElement) {
  await import(`../assets/icons/${icon}.svg`).then((result) => {
    imgElement.src = result.default;
  });
}

function checkAlerts(alertsArray) {
  if (alertsArray.length > 0) {
    return true;
  }
  return false;
}

function getAlerts(alertsArray) {
  const alertDiv = document.createElement("div");
  alertDiv.className = "alert-container position-absolute align-center";

  const imgAlert = document.createElement("img");
  setIconPath("alert", imgAlert);
  imgAlert.className = "alert-icon";

  imgAlert.addEventListener("mouseenter", toolTipMouseEnter);
  imgAlert.addEventListener("mouseout", toolTipMouseOut);

  imgAlert.alt = "Alerts";

  const alertList = document.createElement("ul");
  alertList.className = "alert-list alert-background";
  alertsArray.forEach((alert) => {
    const alertHeadline = document.createElement("li");
    alertHeadline.textContent = alert.headline;
    alertHeadline.className = "alert-headline";

    alertList.append(alertHeadline);
  });

  alertDiv.append(imgAlert, alertList);
  return alertDiv;
}

function renderSecondaryInfo(weatherData, unit) {
  const secondaryInfo = document.createElement("div");
  secondaryInfo.className = "secondary-info";
  secondaryInfo.innerHTML = `
    <ul class="info-list translucent">
        <li class="info-list-item"><span class="info-data">Rain: ${weatherData.precipProb}%</span></li>
        <li class="info-list-item"><span class="info-data">Humidity: ${weatherData.humidity}%</span></li>
        <li class="info-list-item"><span class="info-data">Wind: ${weatherData.windSpeed}${getUnit(unit, true)}</span></li>
    </ul>
  `;

  return secondaryInfo;
}

function renderComplementaryInfo(weatherData) {
  const complementaryInfo = document.createElement("div");
  complementaryInfo.className = "complementary-info";
  complementaryInfo.innerHTML = `
    <ul class="info-list translucent">
      <li class="info-list-item"><span class="info-data">${weatherData.conditions}</span></li>
    </ul>
  `;

  return complementaryInfo;
}

function renderDayTimeline(weatherData, unit) {
  const timelineWrapper = document.createElement("div");
  timelineWrapper.className = "timeline-wrapper";

  const dayTimeline = document.createElement("div");
  dayTimeline.className = "day-timeline translucent-panel";

  timelineWrapper.append(dayTimeline);

  weatherData.forEach((hourTemp) => {
    const timelineSection = document.createElement("div");
    timelineSection.className = "timeline-section";

    const tempIconContainer = document.createElement("div");
    tempIconContainer.className = "display-flex justify-center flex-column";

    const weatherIcon = document.createElement("img");
    weatherIcon.className = "weather-icon timeline-weather-icon";
    setIconPath(hourTemp.icon, weatherIcon);

    const tempSpan = document.createElement("span");
    tempSpan.className = "timeline-temp";
    tempSpan.textContent = `${formatTemp(hourTemp.temp)}°${getUnit(unit)}`;

    tempIconContainer.append(weatherIcon, tempSpan);

    const hourSpan = document.createElement("span");
    hourSpan.className = "timeline-hour";
    hourSpan.textContent = hourTemp.hour;
    /* timelineSection.innerHTML = `
        <span class="timeline-hour">${hourTemp.hour}</span>`; */

    timelineSection.append(tempIconContainer, hourSpan);

    dayTimeline.appendChild(timelineSection);
  });

  return timelineWrapper;
}

function renderNextDays(weatherData) {
  const nextDaysContainer = document.createElement("div");
  nextDaysContainer.className = "next-days";

  weatherData.forEach((day) => {
    const nextDayCard = document.createElement("div");
    nextDayCard.className = `next-day-card translucent`;

    const formattedDay = new Date(day.date).toLocaleDateString("en-US", {
      weekday: "short",
    });

    const paraDayName = document.createElement("p");
    paraDayName.textContent = formattedDay;

    const weatherIcon = document.createElement("img");
    weatherIcon.className = "weather-icon next-days-icons";
    setIconPath(day.icon, weatherIcon);
    weatherIcon.alt = day.iconAlt;

    const paraMinMaxTemp = document.createElement("p");
    const spanMin = document.createElement("span");
    spanMin.textContent = formatTemp(day.tempMin) + "°";
    const spanMax = document.createElement("span");
    spanMax.textContent = formatTemp(day.tempMax) + "°";

    paraMinMaxTemp.append(spanMin, "/", spanMax);

    nextDayCard.append(paraDayName, weatherIcon, paraMinMaxTemp);

    nextDaysContainer.appendChild(nextDayCard);
  });

  return nextDaysContainer;
}

function formatTemp(temp) {
  return Number(temp.toFixed());
}

async function setBodyBackground(weatherCondition) {
  const body = document.querySelector("body");
  body.className = weatherCondition;

  await import(`../assets/backgroundImages/${weatherCondition}.jpg`).then(
    (result) => {
      body.style.backgroundImage = `url(${result.default})`;
    },
  );

  appendToMainSection(getBackgroundPhotoCredits(weatherCondition));
}

function setTranslucentClass(isRendered = false) {
  const translucentElements = document.querySelectorAll(".translucent");
  const bodyBackgroundClass = document.querySelector("body").className;
  translucentElements.forEach((element) => {
    if (isRendered) {
      const [mainClass, translucentClass] = [...element.className.split(" ")];

      element.className = `${mainClass} ${translucentClass}`;
    }
    element.classList.add(`translucent-${bodyBackgroundClass}`);
  });
}

const mainSection = document.querySelector("main");

const appendToMainSection = (component) => {
  mainSection.appendChild(component);
};

const cleanMainSection = () => {
  mainSection.innerHTML = "";
};

function renderLoadingScreen() {
  cleanMainSection();

  const loadingScreen = document.createElement("div");
  loadingScreen.className = "loading-screen";
  loadingScreen.innerHTML = `
      <div class="loading-info translucent-panel">
        <h1>Looking at the sky</h1>
        <div class="spinning-wheel"></div>
      </div>
    `;

  return loadingScreen;
}

function getBackgroundPhotoCredits(icon) {
  const oldCredits = document.querySelector(".credits-span");

  if (oldCredits) {
    oldCredits.remove();
  }

  const photos = photoCredits.photos;
  const currentPhoto = photos.find((photo) => photo.weatherCondition === icon);

  const [authorName, authorProfile, photoId] = [
    currentPhoto.photographer.name,
    currentPhoto.photographer.profile,
    currentPhoto.id,
  ];

  const creditsSpan = document.createElement("span");
  creditsSpan.className = "credits-span translucent-panel";
  creditsSpan.innerHTML = `
    <a href="${photoCredits.website}fotografias/${photoId}">Photo </a>
    by 
    <a href="${photoCredits.website}${authorProfile}">${authorName}
    </a> on 
    <a href="${photoCredits.website}"> ${photoCredits.source}
    </a>`;

  return creditsSpan;
}

export {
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
};
