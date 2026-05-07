const myForm = document.getElementById("myForm");
const submitButton = document.getElementById("submit");
const resultArea = document.getElementById("result-area");
const saveButton = document.getElementById("saveButton");
const shareButton = document.getElementById("shareButton");
const backButton = document.getElementById("backButton");
const resetButton = document.getElementById("resetButton");
const resultImg = document.getElementById("result-img");
const loading = document.querySelector(".loading");
const intro = document.querySelector(".intro");
const container = document.querySelector(".container");
const selectedColor = document.querySelector('input[name="color"]:checked');
let cropper;
let currentInput;

// canvas
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
ctx.imageSmoothingEnabled = false;
const CANVAS_WIDTH = 776;
const CANVAS_HEIGHT = 1200;
canvas.width = CANVAS_WIDTH;
canvas.height = CANVAS_HEIGHT;

let nickname;
let userId;
let userTalk;
let photo;
let theme = 1;
const pageNum = "11";
let photoCard = `card${pageNum}/bgcard/frame.jpg`;
let icon = `card${pageNum}/icon.png`;

//닉네임
ctx.font = "bold 25px NanumBarunGothic"; // Set font size and family
ctx.fillStyle = "black"; // Set text color

// Function to find and draw the photo card background
function findphotoCard() {
  console.log("ddd??");
  const bgImage = new Image();
  bgImage.src = `images/${photoCard}`;
  bgImage.onload = function () {
    ctx.drawImage(bgImage, 0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    console.log("Background card drawn: " + bgImage.src);
    findRange();
  };
  // Debugging: handle image loading error
  bgImage.onerror = function () {
    console.error("Error loading image: " + bgImage.src);
  };

  console.log("Image source set to: " + bgImage.src);
}

// range 값에 따라
function drawRangeOnCanvas(output, index) {
  console.log("draw Range On Canvas 순서 : " + index + ", 위치 : " + output);
  const x = parseInt(output);
  let y;
  if (index == 1) {
    y = 238;
  } else if (index == 2) {
    y = 400;
  } else if (index == 3) {
    y = 560;
  } else if (index == 4) {
    y = 724;
  } else if (index == 5) {
    y = 881;
  } else if (index == 6) {
    y = 1045;
  }

  const image = new Image();
  image.src = `images/` + icon;
  image.onload = function () {
    ctx.drawImage(image, x, y, 79, 61);
    console.log("Range icon drawn: " + image.src);
    //findNickname();
    addImage();
  };

  // Debugging: handle image loading error
  image.onerror = function () {
    console.error("Error loading icon image: " + image.src);
  };
}

// Form submission handler
myForm.addEventListener("submit", (event) => {
  event.preventDefault();
  //console.log(selectedColor.value);
  makeCard();
});

function makeCard() {
  myForm.classList.add("hidden");
  loading.classList.remove("hidden");
  check_percentage();
  localStorage.clear();
  findphotoCard();
}

// Function to process and draw photos from file inputs
function findRange() {
  const outputs = document.querySelectorAll(".disable-jquery-output");
  outputs.forEach((output, index) => {
    drawRangeOnCanvas(output.value, index + 1);
    console.log(output.value, index + 1);
    //drawCroppedImageOnCanvas(img, index + 1);
  });
  //console.log("BACK 호출");
  //findphotoCard();
  //console.log("BACK 완료");
  addImage();
}

function addImage() {
  const imageData0 = canvas.toDataURL("image/png", 1);
  const link0 = document.createElement("a");
  link0.href = imageData0;
  resultImg.src = link0.href;
}
// Function to save the canvas as an image
function saveDivAsJpg(fileName) {
  const imageData = canvas.toDataURL("image/png", 1);
  const link = document.createElement("a");
  link.href = imageData;
  link.download = `${fileName}.png`;
  link.click();
}

function shareOnTwitter() {
  const shareUrl = "https://twitter.com/intent/tweet";
  const text = `🤍최애 CP 취향표 2탄 공개🤍\n\n#취향표\n#취향표메이커\n`;
  const url = `http://makecard.store/favorite${pageNum}.php`;
  const fullUrl = `${shareUrl}?text=${encodeURIComponent(
    text
  )}&url=${encodeURIComponent(url)}`;
  window.open(fullUrl, "_blank");
}

// loading

function check_percentage() {
  let percentage = document.querySelector(".percentage");
  let percentageValue = +percentage.textContent;

  setTimeout(function () {
    // console.log(percentage.textContent);

    if (percentageValue < 100) {
      update_percentage();
    } else {
      loading.classList.add("hidden");
      resultArea.classList.remove("hidden");
      //message.classList.remove("hidden");
      resultArea.classList.add("animated", "fadeInUp");
    }

    // else {
    //   percentage.textContent = 100;
    // }
  }, 100);
}

function update_percentage() {
  let percentage = document.querySelector(".percentage");
  let percentageValue = +percentage.textContent;
  let progress = document.querySelector(".progress");
  let progressCat = document.querySelector(".progress-cat");

  let step = percentageValue + Math.ceil(Math.random() * 5);

  percentage.textContent = step;
  progress.setAttribute("style", `width:${step}%`);
  progressCat.setAttribute("style", `left:${step - 5}%`);
  // console.log(step, progress.style.width, progressCat.style.left);
  check_percentage();
}

// Event listeners for buttons
saveButton.addEventListener("click", () => saveDivAsJpg("card"));
shareButton.addEventListener("click", () => shareOnTwitter());
/* 20240714 localStorage */
backButton.addEventListener("click", () => backFrame());
resetButton.addEventListener("click", () => resetFrame());

/* 20240714 localStorage */
function backFrame() {
  localStorage.clear();
  location.reload();
}

function resetFrame() {
  localStorage.clear();
  loadingScreen = localStorage.setItem(`loadingScreen11`, true);
  location.reload();
  start();
}

function start() {
  /* 20240714 */
  loadingScreen = localStorage.setItem(`loadingScreen11`, true);
  intro.classList.add("hidden");
  container.classList.remove("hidden");
  container.classList.add("animated", "fadeInUp");
}

document.addEventListener("DOMContentLoaded", function () {
  const labels = document.querySelectorAll(".color-label");

  labels.forEach(function (label) {
    label.addEventListener("click", function () {
      const radioInput = label.querySelector("input[type='radio']");

      if (radioInput) {
        radioInput.checked = true;
        radioInput.dispatchEvent(new Event("change"));

        // 추가: 라디오 버튼의 checked 속성을 직접 변경하여 HTML 소스에 반영
        const allRadios = document.querySelectorAll("input[type='radio']");
        allRadios.forEach(function (radio) {
          radio.checked = false; // 모든 라디오 버튼의 checked 속성을 false로 설정
        });
        radioInput.checked = true; // 클릭된 라디오 버튼의 checked 속성을 true로 설정
      }
    });
  });

  const radios = document.querySelectorAll("input[name='color']");

  radios.forEach(function (radio) {
    radio.addEventListener("change", function () {
      if (radio.checked) {
        if (radio.value == "pink") {
          theme = 1;
          localStorage.setItem(`theme`, 1);
        } else if (radio.value == "black") {
          theme = 2;
          localStorage.setItem(`theme`, 2);
        }

        //photoCard = `card11/bgcard/frame${theme}.png`;
        //console.log(" theme : " + theme);
      }
    });
  });
});

/* 20240714 localStorage */
window.addEventListener("load", () => {
  // 모든 label 요소를 가져옵니다
  const labelFiles = document.querySelectorAll(".label-file");
  // 각 label 요소의 background URL 값을 불러와서 적용합니다
  labelFiles.forEach((label) => {
    const id = label.getAttribute("data-id");
    const savedBackgroundUrl = localStorage.getItem(`labelBackgroundUrl_${id}`);

    if (savedBackgroundUrl) {
      label.style.background = savedBackgroundUrl;
    } else {
      label.style.background = "url(../images/card/default.jpg)";
    }
  });

  const filePreviews = document.querySelectorAll(".file-preview");

  filePreviews.forEach((file) => {
    const url = file.getAttribute("data-url");
    //console.log("url : " + url);
    const savedpreviewUrl = localStorage.getItem(`previewUrl_${url}`);
    //console.log(savedpreviewUrl);
    if (savedpreviewUrl) {
      file.src = savedpreviewUrl;
    } else {
      file.src = "images/card/preview.jpg";
    }
  });

  const loadingScreen = localStorage.getItem(`loadingScreen11`);
  if (loadingScreen) {
    start();
  }

  // 20240715
  const storedtheme = localStorage.getItem(`theme`);
  if (storedtheme == 1) {
    document.querySelector("#pink").checked = true;
    theme = 1;
  } else if (storedtheme == 2) {
    document.querySelector("#black").checked = true;
    theme = 2;
  }
  //photoCard = `card11/bgcard/frame${theme}.png`;
  console.log("theme : " + theme);
  //console.log("photoCard : " + photoCard);
});

// JavaScript
function updateRangeOutput(el, index) {
  const messageLists = [
    ["스릴을 즐김", "회전목마도 무서움"],
    ["민초파", "반민초파"],
    ["프로그래머", "기계치"],
    ["이게무섭니?", "쫄보"],
    ["인간프린트기", "악필"],
    ["운동선수", "인간이 맞나?"],
  ];

  let message = "보통";
  if (el.value > 600) {
    message = messageLists[index][0];
  } else if (el.value < 105) {
    message = messageLists[index][1];
  } else {
    message = "보통";
  }

  document.querySelector("#output-of-" + el.id).innerHTML = message;
}
