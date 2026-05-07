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
//const message = document.querySelector(".message");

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
let userTalk;
let photo;
let theme = 1;
let photoCard = `card/bgcard/frame21.png`;

//닉네임
ctx.font = "bold 25px NanumBarunGothic"; // Set font size and family
ctx.fillStyle = "black"; // Set text color

// Function to find and draw the photo card background
function findphotoCard() {
  const bgImage = new Image();
  bgImage.src = `images/${photoCard}`;
  bgImage.onload = function () {
    ctx.drawImage(bgImage, 0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    //console.log("Background card drawn: " + bgImage.src);
    findNickname();
  };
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
  if (currentInput.dataset.index == 0) {
    canvas = cropper.getCroppedCanvas({
      width: 104,
      height: 104,
    });
  } else {
    canvas = cropper.getCroppedCanvas({
      width: 215,
      height: 215,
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
  drawCroppedImageOnCanvas(imgElement, currentInput.dataset.index);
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
function drawCroppedImageOnCanvas(imgElement, index) {
  const x = [49, 282, 517, 750, 49, 282, 517, 750, 49, 282, 542];
  const y = [173, 173, 173, 173, 455, 455, 455, 455, 736, 736, 710];

  const image = new Image();
  image.src = imgElement.src;
  image.onload = function () {
    let width = image.width;
    let height = image.height;
    let max_width; // Image's max width
    let max_height;
    // 20240715 profile 수정
    if (index == 11) {
      max_width = 104; // Image's max width
      max_height = 104;
    } else {
      max_width = 215; // Image's max width
      max_height = 215; // Image's max height
    }
    //console.log(index, max_width, max_height);
    if (width > max_width) {
      height = height / (width / max_width);
      width = max_width;
    }
    if (height > max_height) {
      height = max_height;
    }

    ctx.drawImage(image, x[index - 1], y[index - 1], width, height);
    //console.log("Image drawn on canvas at position " + index);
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
  popover.classList.add("hidden");
  check_percentage();
  /* 20240714 localStorage */
  localStorage.clear();
  findPhoto();
}

// Function to process and draw photos from file inputs
function findPhoto() {
  const previews = document.querySelectorAll(".file-preview");
  previews.forEach((img, index) => {
    // 20240715 profile 수정
    drawCroppedImageOnCanvas(img, index + 1);
    //console.log(img, index + 1);
  });
  findphotoCard();
}

// Function to find and draw the nickname
function findNickname() {
  nickname = myForm.nickname.value || "ㅇㅇ";
  ctx.fillText(nickname, 548, 845);

  ctx.font = "normal 20px NanumBarunGothic"; // Set font size and family
  ctx.fillStyle = "#777"; // Set text color

  userId = myForm.userId.value || "makecard0";
  ctx.fillText("@" + userId, 548, 883);
  userTalk = myForm.userTalk.value || "제 최애를 보세요♥";
  ctx.fillText(userTalk, 548, 914);
  //console.log(nickname, userId, userTalk);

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
  const text = `${nickname} 님의 취향표 완성! \n🤍최애 아이돌 취향표 공개🤍\n\n#취향표\n#취향표메이커\n`;
  const url = "http://makecard.store/favorite.html";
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
  loadingScreen = localStorage.setItem(`loadingScreen`, true);
  location.reload();
  start();
}

$(function () {
  $('[data-toggle="popover"]').popover();
});

function start() {
  /* 20240714 */
  loadingScreen = localStorage.setItem(`loadingScreen`, true);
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
        //20240715
        if (radio.value == "pink") {
          theme = 2;
          localStorage.setItem(`theme`, 2);
        } else if (radio.value == "blue") {
          theme = 3;
          localStorage.setItem(`theme`, 3);
        } else if (radio.value == "violet") {
          theme = 4;
          localStorage.setItem(`theme`, 4);
        } else {
          theme = 1;
          localStorage.setItem(`theme`, 1);
        }

        photoCard = `card/bgcard/frame2${theme}.png`;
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
    }
    // 20240715 profile 수정
    // else {
    //   label.style.background = "url(../images/card/default.jpg)";
    // }
  });

  const filePreviews = document.querySelectorAll(".file-preview");

  filePreviews.forEach((file) => {
    const url = file.getAttribute("data-url");
    //console.log("file url : " + url);
    const savedpreviewUrl = localStorage.getItem(`previewUrl_${url}`);
    //console.log(savedpreviewUrl);
    if (savedpreviewUrl) {
      file.src = savedpreviewUrl;
    }
    // 20240715 profile 수정
    // else {
    //   file.src = "images/card/preview.jpg";
    // }
  });

  const loadingScreen = localStorage.getItem(`loadingScreen`);
  if (loadingScreen) {
    start();
  }
  // 20240715
  const storedtheme = localStorage.getItem(`theme`);
  if (storedtheme == 1) {
    document.querySelector("#black").checked = true;
    theme = 1;
  } else if (storedtheme == 2) {
    document.querySelector("#pink").checked = true;
    theme = 2;
  } else if (storedtheme == 3) {
    document.querySelector("#blue").checked = true;
    theme = 3;
  } else if (storedtheme == 4) {
    document.querySelector("#violet").checked = true;
    theme = 4;
  }
  photoCard = `card/bgcard/frame2${theme}.png`;
  console.log("theme : " + theme);
  console.log("photoCard : " + photoCard);
});
