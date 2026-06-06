function calculateAge() {
  const day = parseInt(document.getElementById('day').value);
  const month = parseInt(document.getElementById('month').value);
  const year = parseInt(document.getElementById('year').value);
  const result = document.getElementById('result');

  // Validation
  if (!day || !month || !year) {
    result.className = 'result show';
    result.innerHTML = '<p class="error">⚠️ Please fill in all fields!</p>';
    return;
  }

  if (month < 1 || month > 12) {
    result.className = 'result show';
    result.innerHTML = '<p class="error">⚠️ Invalid month! Enter 1–12.</p>';
    return;
  }

  if (day < 1 || day > 31) {
    result.className = 'result show';
    result.innerHTML = '<p class="error">⚠️ Invalid day! Enter 1–31.</p>';
    return;
  }

  if (year < 1900) {
    result.className = 'result show';
    result.innerHTML = '<p class="error">⚠️ Please enter a valid year!</p>';
    return;
  }

  const today = new Date();
  const birthDate = new Date(year, month - 1, day);

  if (birthDate > today) {
    result.className = 'result show';
    result.innerHTML = '<p class="error">⚠️ Date of birth cannot be in the future!</p>';
    return;
  }

  // Age Calculation
  let years = today.getFullYear() - birthDate.getFullYear();
  let months = today.getMonth() - birthDate.getMonth();
  let days = today.getDate() - birthDate.getDate();

  if (days < 0) {
    months--;
    const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    days += prevMonth.getDate();
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  // Fun stats
  const totalDays = Math.floor((today - birthDate) / (1000 * 60 * 60 * 24));
  const totalHours = totalDays * 24;
  const totalMinutes = totalHours * 60;

  const formatNum = (n) => n.toLocaleString('en-IN');

  result.className = 'result show';
  result.innerHTML = `
    <p class="result-title">✦ Your Age</p>

    <div class="boxes">
      <div class="box">
        <span>${years}</span>
        <p>Years</p>
      </div>
      <div class="box">
        <span>${months}</span>
        <p>Months</p>
      </div>
      <div class="box">
        <span>${days}</span>
        <p>Days</p>
      </div>
    </div>

    <div class="divider"></div>

    <div class="fun-stats">
      <h3>✦ You have lived for</h3>
      <div class="stat-row">
        <span class="stat-label">🗓️ Total Days</span>
        <span class="stat-value">${formatNum(totalDays)}</span>
      </div>
      <div class="stat-row">
        <span class="stat-label">⏰ Total Hours</span>
        <span class="stat-value">${formatNum(totalHours)}</span>
      </div>
      <div class="stat-row">
        <span class="stat-label">⚡ Total Minutes</span>
        <span class="stat-value">${formatNum(totalMinutes)}</span>
      </div>
    </div>
  `;
}