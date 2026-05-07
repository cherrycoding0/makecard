function check_percentage() {
  let percentage = document.querySelector(".percentage");
  let percentageValue = +percentage.textContent;

  setTimeout(function () {
    if (percentageValue < 100) {
      update_percentage();
    } else {
      percentage.textContent = 100;
      loading = document.querySelector(".loading");
      loading.classList.add("hidden");
    }
  }, 100);
}

function update_percentage() {
  let percentage = document.querySelector(".percentage");
  let percentageValue = +percentage.textContent;
  let progress = document.querySelector(".progress");

  percentage.textContent = percentageValue + Math.ceil(Math.random() * 5);
  progress.setAttribute(
    "style",
    `width:${percentageValue + Math.ceil(Math.random() * 5)}%`
  );

  check_percentage();
}
