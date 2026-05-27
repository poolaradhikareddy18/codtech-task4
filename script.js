async function loadAnalytics() {

  const response = await fetch("http://localhost:5000/analytics");

  const data = await response.json();

  let output = "";

  data.forEach((item) => {

    let type = "Unproductive";

    if (
      item.website.includes("github") ||
      item.website.includes("leetcode") ||
      item.website.includes("stackoverflow")
    ) {
      type = "Productive";
    }

    output += `
      <div class="card">
        <h3>${item.website}</h3>
        <p>Time Spent: ${item.timeSpent} sec</p>
        <p>Status: ${type}</p>
      </div>
    `;

  });

  document.getElementById("data").innerHTML = output;

}

loadAnalytics();