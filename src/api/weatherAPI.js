async function getWeatherData(query, isMetric) {
  query = query === "" ? "Palestra Italia" : query;
  const url =
    "https://weather.visualcrossing.com/" +
    "VisualCrossingWebServices/rest/services/timeline/" +
    query +
    `?unitGroup=${isMetric ? "metric" : "us"}`;

  console.log(url);

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Weather API error: ${response.status}`);
  }

  const data = await response.json();
  return data;
}

export { getWeatherData };
