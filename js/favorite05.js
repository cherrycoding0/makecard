const myForm = document.getElementById("myForm");
const submitButton = document.getElementById("submit");
const resultArea = document.getElementById("result-area");
const saveButton = document.getElementById("saveButton");
const shareButton = document.getElementById("shareButton");
const backButton = document.getElementById("backButton");
/* 20240714 */
const resetButton = document.getElementById("resetButton");
const resultImg = document.getElementById("result-img");
const loading = document.querySelector(".loading");
const intro = document.querySelector(".intro");
const container = document.querySelector(".container");
const popover = document.querySelector(".btn-popover");
const selectedColor = document.querySelector('input[name="color"]:checked');
const selectedBox = document.querySelector('input[name="frame-box"]:checked');

let cropper;
let currentInput;

// canvas
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
ctx.imageSmoothingEnabled = false;
const CANVAS_WIDTH = 1000;
const CANVAS_HEIGHT = 1000;
canvas.width = CANVAS_WIDTH;
canvas.height = CANVAS_HEIGHT;

let nickname;
let userId;
let textLogo;
let photo;
let theme = 1;
//let photoCard = `card4/bgcard/frame1.png`;
let bgColor = "#fff";

// Function to find and draw the photo card background
function findBgColor() {
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  console.log("1. selected bgColor: " + bgColor);
  findNickname();
  findPhoto();
}

// Function to show Cropper.js modal
function showCropper(input) {
  currentInput = input;
  const file = input.files[0];
  const reader = new FileReader();
  reader.onload = function (e) {
    const img = document.getElementById("cropImage");
    img.src = e.target.result;
    $("#cropModal").modal("show");
    cropper = new Cropper(img, {
      aspectRatio: 1, // Adjust aspect ratio if needed
      viewMode: 1,
      autoCropArea: 1,
      zoomable: false,
    });
  };
  reader.readAsDataURL(file);
}

document.getElementById("cropButton").addEventListener("click", function () {
  let canvas;
  if (theme == 1) {
    canvas = cropper.getCroppedCanvas({
      width: 278,
      height: 278,
    });
  } else {
    canvas = cropper.getCroppedCanvas({
      width: 210,
      height: 210,
    });
  }
  const dataUrl = canvas.toDataURL();
  const imgElement = document.getElementById(
    "preview" + currentInput.dataset.index
  );
  const labelFile = document.getElementById(
    "labelFile" + currentInput.dataset.index
  );

  imgElement.src = dataUrl;
  //imgElement.classList.remove("hidden");
  // Draw cropped image on the main canvas
  //drawCroppedImageOnCanvas(imgElement, currentInput.dataset.index);
  labelFile.style.backgroundImage = `url('${imgElement.src}')`;
  /* 20240714 localStorage */
  const backgroundUrl = labelFile.style.backgroundImage;
  const previewUrl = imgElement.src;
  localStorage.setItem(
    `labelBackgroundUrl_${currentInput.dataset.index}`,
    backgroundUrl
  );
  localStorage.setItem(`previewUrl_${currentInput.dataset.index}`, previewUrl);

  cropper.destroy();
  $("#cropModal").modal("hide");
});

document
  .getElementById("cropModal")
  .addEventListener("hidden.bs.modal", function () {
    if (cropper) {
      cropper.destroy();
    }
  });

// Function to draw the cropped image on the canvas
function drawCroppedImageOnCanvas(imgElement, index, callback) {
  let x = [];
  let y = [];
  if (theme == 1) {
    x = [76, 361, 646, 76, 361, 646, 76, 361, 646];
    y = [100, 100, 100, 386, 386, 386, 671, 671, 671];
  } else {
    x = [
      74, 288, 502, 716, 74, 288, 502, 716, 74, 288, 502, 716, 74, 288, 502,
      716,
    ];
    y = [
      91, 91, 91, 91, 306, 306, 306, 306, 520, 520, 520, 520, 734, 734, 734,
      734,
    ];
  }

  const image = new Image();
  image.src = imgElement.src;
  image.onload = function () {
    let width = image.width;
    let height = image.height;
    let max_width; // Image's max width
    let max_height;
    if (theme == 2) {
      max_width = 210; // Image's max width
      max_height = 210;
    } else {
      max_width = 278; // Image's max width
      max_height = 278; // Image's max height
    }
    //console.log(index, max_width, max_height);
    if (width > max_width) {
      height = height / (width / max_width);
      width = max_width;
    }
    if (height > max_height) {
      height = max_height;
    }
    if (bgColor == "#fff") {
      ctx.beginPath();
      ctx.strokeStyle = "#ddd"; // some color/style
      ctx.lineWidth = 1; // thickness
      ctx.drawImage(image, x[index - 1], y[index - 1], width, height);
      ctx.strokeRect(x[index - 1], y[index - 1], width, height);
      console.log("4-1. strokeRect " + index);
    } else {
      ctx.drawImage(image, x[index - 1], y[index - 1], width, height);
    }

    console.log("4. Image drawn on canvas at position " + index);

    if (callback) callback(); // Call the callback function after drawing
  };
}

// Form submission handler
myForm.addEventListener("submit", (event) => {
  event.preventDefault();
  console.log(selectedColor.value);
  console.log("theme : " + theme);
  makeCard();
});

function makeCard() {
  myForm.classList.add("hidden");
  loading.classList.remove("hidden");
  popover.classList.add("hidden");
  check_percentage();
  /* 20240714 localStorage */
  localStorage.clear();
  findBgColor();
}

// Function to process and draw photos from file inputs
function findPhoto() {
  const previews = document.querySelectorAll(".file-preview");
  let imagesToLoad = previews.length; // Counter for images to load

  previews.forEach((img, index) => {
    drawCroppedImageOnCanvas(img, index + 1, () => {
      imagesToLoad--; // Decrement counter when an image is loaded and drawn
      if (imagesToLoad === 0) {
        addImage(); // Call addImage only when all images are processed
      }
    });
  });
}

// Function to find and draw the nickname
function findNickname() {
  nickname = myForm.nickname.value
    ? myForm.nickname.value + " 취향표"
    : "나만의 취향표";
  //console.log("2. 제목 : " + nickname);
  ctx.textAlign = "center";
  ctx.font = "normal 46px neodgm"; // Set font size and family

  if (bgColor == "#000") {
    ctx.fillStyle = "#fff"; // Set text color
  } else {
    ctx.fillStyle = "#000"; // Set text color
  }
  ctx.fillText(nickname, 500, 68);
  ctx.font = "normal 16px neodgm"; // Set font size and family
  textLogo = "제작 사이트 ☞ 취향표메이커 (www.makecard.store)";
  //console.log("3. 로고 : " + textLogo);
  ctx.fillText(textLogo, 500, 980);
}
function addImage() {
  //console.log("완성 이미지 !");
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
  const text = `🤍나만의 9칸 커스텀 취향표 공개🤍\n\n#취향표\n#취향표메이커\n`;
  const url = "http://makecard.store/favorite05.html";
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
  loadingScreen = localStorage.setItem(`loadingScreen5`, true);
  location.reload();
  start();
}

$(function () {
  $('[data-toggle="popover"]').popover();
});

function start() {
  /* 20240714 */
  loadingScreen = localStorage.setItem(`loadingScreen5`, true);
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

  const frameRadios = document.querySelectorAll("input[name='frame-box']");

  frameRadios.forEach(function (frame) {
    frame.addEventListener("change", function () {
      /* 20240714 */
      if (frame.value == "frame1") {
        theme = 1;
        localStorage.setItem(`theme`, 1);
      } else if (frame.value == "frame2") {
        theme = 2;
        localStorage.setItem(`theme`, 2);
      }

      //photoCard = `card4/bgcard/frame${theme}.png`;
      //console.log(" theme : " + theme);
      //console.log(" photoCard : " + photoCard);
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

  const loadingScreen = localStorage.getItem(`loadingScreen5`);
  if (loadingScreen) {
    start();
  }
  const storedbgColor = localStorage.getItem(`bgColor`);
  if (storedbgColor == "white") {
    document.querySelector("#white").checked = true;
    bgColor = "#fff";
  } else if (storedbgColor == "violet") {
    document.querySelector("#violet").checked = true;
    bgColor = "#cdabf8";
  } else if (storedbgColor == "pink") {
    document.querySelector("#pink").checked = true;
    bgColor = "#f6ccf0";
  } else if (storedbgColor == "mint") {
    document.querySelector("#mint").checked = true;
    bgColor = "#bff7f6";
  } else if (storedbgColor == "green") {
    document.querySelector("#green").checked = true;
    bgColor = "#c6fdc4";
  } else if (storedbgColor == "yellow") {
    document.querySelector("#yellow").checked = true;
    bgColor = "#faf9a7";
  } else if (storedbgColor == "black") {
    document.querySelector("#black").checked = true;
    bgColor = "#000";
  }
  //console.log("bgColor : " + bgColor);

  // 20240715
  const storedtheme = localStorage.getItem(`theme`);
  if (storedtheme == 1) {
    document.querySelector("#frame1").checked = true;
    frameBoxes.forEach(function (frameBox) {
      frameBox.classList.add("hidden");
    });
    theme = 1;
  } else if (storedtheme == 2) {
    document.querySelector("#frame2").checked = true;
    frameBoxes.forEach(function (frameBox) {
      frameBox.classList.remove("hidden");
    });
    theme = 2;
  }
});

const frameRadios = document.querySelectorAll("input[name='frame-box']");
const frameBoxes = document.querySelectorAll(".frame-box-4");
const filePreviews = document.querySelectorAll(".file-preview");
const labelFiles = document.querySelectorAll(".label-file");
frameRadios.forEach(function (frameRadio) {
  frameRadio.addEventListener("change", function () {
    if (frameRadio.checked) {
      if (frameRadio.value == "frame1") {
        frameBoxes.forEach(function (frameBox) {
          frameBox.classList.add("hidden");
        });
      } else if (frameRadio.value == "frame2") {
        frameBoxes.forEach(function (frameBox) {
          frameBox.classList.remove("hidden");
        });
      }
    }
    filePreviews.forEach((file) => {
      file.src = "images/card/preview.jpg";
    });
    labelFiles.forEach((label) => {
      label.style.background = "url(../images/card/default.jpg)";
    });
    localStorage.removeItem("image");
    loadingScreen = localStorage.setItem(`loadingScreen5`, true);
  });
});

const radios = document.querySelectorAll("input[name='color']");

radios.forEach(function (radio) {
  radio.addEventListener("change", function () {
    if (radio.checked) {
      //20240715
      if (radio.value == "white") {
        bgColor = "#fff";
        localStorage.setItem(`bgColor`, "white");
      } else if (radio.value == "violet") {
        bgColor = "#cdabf8";
        localStorage.setItem(`bgColor`, "violet");
      } else if (radio.value == "pink") {
        bgColor = "#f6ccf0";
        localStorage.setItem(`bgColor`, "pink");
      } else if (radio.value == "mint") {
        bgColor = "#bff7f6";
        localStorage.setItem(`bgColor`, "mint");
      } else if (radio.value == "green") {
        bgColor = "#c6fdc4";
        localStorage.setItem(`bgColor`, "green");
      } else if (radio.value == "yellow") {
        bgColor = "#faf9a7";
        localStorage.setItem(`bgColor`, "yellow");
      } else if (radio.value == "black") {
        bgColor = "#000";
        localStorage.setItem(`bgColor`, "black");
      }

      //console.log(" bgColor : " + bgColor);
    }
  });
});
