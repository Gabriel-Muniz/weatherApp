function getUnit(isMetric, isWindUnit = false) {
  if (isWindUnit) {
    console.log(isMetric);
    
    return isMetric ? " Km/h" : " Mph";
  }

  return isMetric ? "C" : "F";
}

export { getUnit };
