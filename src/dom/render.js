function renderMainInfo(conditions) {
  console.log(conditions);

  const mainInfo = document.createElement("div");
  mainInfo.className = "main-info align-center position-relative";
  mainInfo.innerHTML = `
        <p>${conditions.address}</p>
        <img src="https://placehold.co/200x200" alt="" />
        <p><span>${conditions.temp}</span><span>°C</span></p>
        ${checkAlerts(conditions.alerts)}
    `;

  return mainInfo;
}

function checkAlerts(alertsArray) {       
  if (alertsArray.length > 0) {
    return '<img class="alert-icon position-absolute" src="https://placehold.co/50x50" alt="" />';
  }
  return ''
}

export { renderMainInfo };
