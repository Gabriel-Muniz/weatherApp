function getMainInfo(weatherObj) {
  console.log(weatherObj);

  return {
    address: weatherObj.resolvedAddress,
    cloudCover: weatherObj.currentConditions.cloudcover,
    feelsLike: weatherObj.currentConditions.feelslike,
    humidity: weatherObj.currentConditions.humidity,
    conditions: weatherObj.currentConditions.conditions,
    temp: weatherObj.currentConditions.temp,
    icon: weatherObj.currentConditions.icon,
    alerts: weatherObj.alerts,
  };
}

function getSecondaryInfo(weatherObj) {
  return {
    precipProb: weatherObj.currentConditions.precipprob,
    humidity: weatherObj.currentConditions.humidity,
    windSpeed: weatherObj.currentConditions.windspeed,
  };
}

function getComplementaryInfo(weatherObj) {
  return {
    conditions: weatherObj.currentConditions.conditions,
  };
}

function getHourTimeline(weatherObj) {
  const auxDay = weatherObj.days[0];
  const dayHours = [];

  for (let i = 2; i <= 22; i += 2) {
    const auxHour = auxDay.hours[i];
    const temp = auxHour.temp;
    const hour = auxHour.datetime.slice(0,5);
    const icon = auxHour.icon;
    dayHours.push({ temp, hour, icon });
  }

  return dayHours;
}

function getNextDaysInfo(weatherObj) {
  const auxNextDays = [];

  for (let i = 1; i <= 7; i++) {
    auxNextDays.push({
      icon: weatherObj.days[i].icon,
      iconAlt: weatherObj.days[i].conditions,
      date: weatherObj.days[i].datetime,
      tempMin: weatherObj.days[i].tempmin,
      tempMax: weatherObj.days[i].tempmax,
    });
  }

  return auxNextDays;
}

export {
  getMainInfo,
  getSecondaryInfo,
  getComplementaryInfo,
  getHourTimeline,
  getNextDaysInfo,
};
