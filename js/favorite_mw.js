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
const CANVAS_WIDTH = 1000;
const CANVAS_HEIGHT = 1000;
canvas.width = CANVAS_WIDTH;
canvas.height = CANVAS_HEIGHT;

let nickname;
let userId;
let userTalk;
let photo;
let theme = 1;
const pageNum = "_mw";
let photoCard = `card${pageNum}/bgcard/frame1.png`;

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
    //findNickname();
    addImage();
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

function openText(input) {
  currentInput = input;
  console.log("Button clicked"); // Debugging line
  textMaker();
  const textareaBox = document.getElementById("textareaBox");
  textareaBox.value = "";
  const newText = document.getElementById("newTextImgCanvas");
  if (newText) {
    newText.remove();
  }
  $("#textModal").modal("show");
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
      width: 228,
      height: 228,
    });
  }
  const dataUrl = canvas.toDataURL();
  const imgElement = document.getElementById(
    "preview" + currentInput.dataset.index
  );
  const labelFile = document.getElementById(
    "labelFile" + currentInput.dataset.index + "-image"
  );

  imgElement.src = dataUrl;
  //imgElement.classList.remove("hidden");
  // Draw cropped image on the main canvas
  drawCroppedImageOnCanvas(imgElement, currentInput.dataset.index);
  labelFile.style.backgroundImage = `url('${imgElement.src}')`;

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

document.getElementById("textButton").addEventListener("click", function () {
  const imgElement = document.getElementById(
    "preview" + currentInput.dataset.index
  );
  const labelFile = document.getElementById(
    "labelFile" + currentInput.dataset.index + "-text"
  );

  // Get the newText image element
  const newText = document.getElementById("newTextImgCanvas");

  // Convert the canvas to a Data URL
  const dataUrl = newText.toDataURL();
  imgElement.src = dataUrl;

  // Set the background image of labelFile
  labelFile.style.backgroundImage = `url('${imgElement.src}')`;

  const backgroundUrl = labelFile.style.backgroundImage;
  const previewUrl = imgElement.src;
  localStorage.setItem(
    `labelBackgroundUrl_${currentInput.dataset.index}`,
    backgroundUrl
  );
  localStorage.setItem(`previewUrl_${currentInput.dataset.index}`, previewUrl);

  //textMaker초기화
  const textareaBox = document.getElementById("textareaBox");
  textareaBox.value = "";

  $("#textModal").modal("hide");
});

// Function to draw the cropped image on the canvas
function drawCroppedImageOnCanvas(imgElement, index) {
  //const x = [33, 269, 506, 743, 33, 269, 506, 743, 33];
  // const y = [154, 154, 154, 154, 440, 440, 440, 440, 725];
  const x = [33, 269, 506, 743, 33, 269, 506, 743, 33, 269, 506, 743];
  const y = [154, 154, 154, 154, 440, 440, 440, 440, 725, 725, 725, 725];

  const image = new Image();
  image.src = imgElement.src;
  image.onload = function () {
    let width = image.width;
    let height = image.height;
    let max_width; // Image's max width
    let max_height;
    if (index == 0) {
      max_width = 104; // Image's max width
      max_height = 104;
    } else {
      max_width = 228; // Image's max width
      max_height = 228; // Image's max height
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
  check_percentage();
  /* 20240714 localStorage */
  localStorage.clear();
  findPhoto();
}

// Function to process and draw photos from file inputs
function findPhoto() {
  const previews = document.querySelectorAll(".file-preview");
  previews.forEach((img, index) => {
    drawCroppedImageOnCanvas(img, index + 1);
  });
  findphotoCard();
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
  const text = `🤍최애 미넌 취향표 공개🤍\n\n#취향표\n#취향표메이커\n`;
  const url = `http://makecard.store/mw.php`;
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
  loadingScreen = localStorage.setItem(`loadingScreen${pageNum}`, true);
  location.reload();
  start();
}

function start() {
  /* 20240714 */
  loadingScreen = localStorage.setItem(`loadingScreen${pageNum}`, true);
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

        photoCard = `card${pageNum}/bgcard/frame${theme}.png`;
        //console.log(" theme : " + theme);
      }
    });
  });

  const radiosToggle = document.querySelectorAll(".toggle-radio");

  radiosToggle.forEach((radio) => {
    const radioNum = radio.getAttribute("data-target");
    if (localStorage.getItem(`radio_${radioNum}`) == "1") {
      if (radio.value == "1") {
        //radio.checked = true;
      }
    } else if (localStorage.getItem(`radio_${radioNum}`) == "2") {
      if (radio.value == "2") {
        //radio.checked = true;
      }
    }
  });

  /* 20240714 localStorage */
  window.addEventListener("load", () => {
    // 모든 label 요소를 가져옵니다
    const labelFiles = document.querySelectorAll(".label-file");
    // 각 label 요소의 background URL 값을 불러와서 적용합니다
    labelFiles.forEach((label) => {
      const id = label.getAttribute("data-id");
      const type = label.getAttribute("data-type");
      const savedBackgroundUrl = localStorage.getItem(
        `labelBackgroundUrl_${id}`
      );

      if (savedBackgroundUrl) {
        label.style.background = savedBackgroundUrl;
      } else {
        if (type == "image") {
          label.style.background = "url(../images/card/default.jpg)";
        } else if (type == "text") {
          label.style.background = "url(../images/card/default2.jpg)";
        }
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

    const loadingScreen = localStorage.getItem(`loadingScreen${pageNum}`);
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
    photoCard = `card${pageNum}/bgcard/frame${theme}.png`;
    console.log("theme : " + theme);
    console.log("photoCard : " + photoCard);
  });
});

// Select all radio buttons with the class 'toggle-radio'
const toggleRadios = document.querySelectorAll(".toggle-radio");

toggleRadios.forEach((radio) => {
  radio.addEventListener("click", function () {
    // Get the target group ID from data-target
    const targetId = this.getAttribute("data-target");

    // Find the related labels for this group
    const imageLabel = document.querySelector(`#labelFile${targetId}-image`);
    const textLabel = document.querySelector(`#labelFile${targetId}-text`);

    if (this.value === "1") {
      // Show '파일 선택'
      imageLabel.style.display = "block";
      textLabel.style.display = "none";
      localStorage.setItem(`radio_${targetId}`, this.value);
    } else if (this.value === "2") {
      // Show '텍스트 만들기'
      imageLabel.style.display = "none";
      textLabel.style.display = "block";
      localStorage.setItem(`radio_${targetId}`, this.value);
    }
  });
});

var codeTemplate =
    "var message = %MESSAGE%;\
var style = %STYLE%;\
var textImage = TextImage(style);\
var img = textImage.toImage(message);\
",
  textImage,
  form,
  textarea,
  gridLine,
  imageDisplay,
  imageDownload,
  codeExample;

function textMaker() {
  textImage = TextImage();
  form = document.querySelector("#text-form");
  textarea = form.querySelector('textarea[name="image-text"]');
  gridLine = form.querySelector('input[name="grid-line"]');
  imageDisplay = form.querySelector(".image-display");
  imageDownload = form.querySelector(".image-download");
  codeExample = document.querySelector(".code-example");

  // 실시간 변경
  form.addEventListener("change", updateImage, false);
  textarea.addEventListener("keyup", updateImage, false);
  updateImage();

  // 버튼 클릭 이벤트 리스너 추가
  //const generateButton = document.querySelector('.generate-button');
  //generateButton.addEventListener('click', updateImage, false);
}

function updateImage() {
  var style = {
      font: form.querySelector('select[name="font-family"]').value,
      align: form.querySelector('select[name="font-align"]').value,
      color: form.querySelector('input[name="font-color"]:checked').value,
      size: parseInt(form.querySelector('input[name="font-size"]').value),

      background: form.querySelector('input[name="background-color"]:checked')
        .value,
      stroke: parseInt(form.querySelector('input[name="stroke"]').value),
      strokeColor: form.querySelector('input[name="stroke-color"]:checked')
        .value,
      lineHeight:
        form.querySelector('input[name="line-height"]').value +
        form.querySelector('select[name="line-height-unit"]').value,
      bold: form.querySelector('input[name="bold"]').checked,
      italic: form.querySelector('input[name="italic"]').checked,
    },
    message = textarea.value;
  if (!message) {
    codeExample.innerHTML = imageDisplay.innerHTML = "";
    codeExample.style.display = "none";
    return;
  }
  textImage.setStyle(style);
  textarea.setAttribute(
    "style",
    "font: " +
      textImage.style.size +
      "pt " +
      textImage.style.font +
      ";" +
      "text-align: " +
      textImage.style.align +
      ";" +
      "line-height: " +
      textImage.style.lineHeight +
      ";" +
      "color: " +
      textImage.style.color +
      ";"
  );
  textImage.toImage(message, function () {
    this.style.width = "228px"; // Set the desired width
    this.style.height = "228px"; // Set the desired height
    // this.style.backgroundColor = style.background;
    // if (gridLine.checked) {
    //     this.style.background = textarea.style.backgroundImage = 'url(../demo/img/grid-line.png)';
    // } else {
    //     this.style.backgroundImage = textarea.style.backgroundImage = 'none';
    // }
    // Set background color and dimensions on text image itself
    this.style.backgroundColor = style.background;
    imageDisplay.innerHTML = this.outerHTML;

    const imgElement = document.createElement("img");

    imgElement.style.width = "228px";
    imgElement.style.height = "228px";
    imgElement.src = this.src; // this.src를 사용하여 이미지 URL을 가져옵니다.

    imageDisplay.innerHTML = ""; // 이전 내용을 지우고
    imageDisplay.appendChild(imgElement); // 새로운 이미지를 추가합니다.

    // imageDownload.href = imgElement.src; // 다운로드 링크 설정
    //     imageDisplay.appendChild(imageDownload);

    // Create a 400x400 canvas to draw the image
    const canvas = document.createElement("canvas");
    canvas.width = 228;
    canvas.height = 228;
    const ctx = canvas.getContext("2d");

    // Draw background on the main canvas
    ctx.fillStyle = style.background;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Wait for the image to load and draw it centered on the 400x400 canvas
    imgElement.onload = function () {
      const x = canvas.width;
      const y = canvas.height;
      ctx.drawImage(imgElement, (x - 200) / 2, (y - 200) / 2, 200, 200);

      // Display the final canvas
      imageDisplay.innerHTML = "";
      imageDisplay.appendChild(canvas);

      // Set up download link
      // imageDownload.href = canvas.toDataURL();
      // imageDownload.download = 'text-image.png';
      // imageDisplay.appendChild(imageDownload);

      canvas.setAttribute("id", "newTextImgCanvas");

      const image = new Image();
      image.src = imgElement.src;
      image.setAttribute("id", "newTextImg");
      image.classList.add("hidden");
      imageDisplay.appendChild(image);
    };
  });
  var template = codeTemplate.replace(
    "%MESSAGE%",
    JSON.stringify(textarea.value, null, 4)
  );
  codeExample.innerHTML = template.replace(
    "%STYLE%",
    JSON.stringify(textImage.style, null, 4)
  );
  codeExample.style.display = "block";
}

document.querySelectorAll(".toggle-radio").forEach((radio) => {
  radio.addEventListener("change", function () {
    const targetIndex = this.getAttribute("data-target");

    // Remove 'selected' class from all <li> elements in the same group
    document
      .querySelectorAll(`[data-target="${targetIndex}"]`)
      .forEach((elem) => {
        elem
          .closest("ul")
          .querySelectorAll("li")
          .forEach((li) => li.classList.remove("selected"));
      });

    // Add 'selected' class to the clicked <li> element in the correct group
    this.closest("li").classList.add("selected");
  });
});

// Initialize the selected state on page load for each checked radio button
document.querySelectorAll(".toggle-radio").forEach((radio) => {
  if (radio.checked) {
    radio.closest("li").classList.add("selected");
  }
});
