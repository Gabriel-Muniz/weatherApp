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

export { getMainInfo, getSecondaryInfo };
