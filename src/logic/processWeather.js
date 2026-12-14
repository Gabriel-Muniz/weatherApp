function getMainInfo(weatherObj) {
  console.log(weatherObj);

  return {
    address: weatherObj.resolvedAddress,
    cloudCover: weatherObj.currentConditions.cloudcover,
    feelsLike: weatherObj.currentConditions.feelslike,
    humidity: weatherObj.currentConditions.humidity,
    conditions: weatherObj.currentConditions.conditions,
    temp: weatherObj.currentConditions.temp,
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
    const hour = i;
    dayHours.push({temp, hour});
  }

  return dayHours;
}

export { getMainInfo, getSecondaryInfo, getComplementaryInfo, getHourTimeline};
