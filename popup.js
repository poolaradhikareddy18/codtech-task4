document.getElementById("loadData").addEventListener("click", async () => {

  const response = await fetch("http://localhost:5000/analytics");

  const data = await response.json();

  let output = "";

  data.forEach((item) => {

    output += `
      <p>
        ${item.website} - ${item.timeSpent} sec
      </p>
    `;

  });

  document.getElementById("result").innerHTML = output;

});