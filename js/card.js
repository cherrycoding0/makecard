const myForm = document.getElementById("myForm");
const resultArea = document.getElementById("resultArea");
const loading = document.getElementById("loading");
const resultLetter = document.getElementById("result-letter");
const resultContent = document.getElementById("result-content");
const resultName = document.getElementById("result-name");

// Form submission handler
myForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value;
  const content = document.getElementById("content").value;
  //   const letter = document.querySelector('input[name="letter"]:checked').value;
  const file = document.getElementById("file").value;
  console.log("Name:", name);
  console.log("Content:", content);
  console.log("File:", file);
  loading.classList.remove("hidden");
  myForm.classList.add("hidden");
  setTimeout(function () {
    resultArea.classList.remove("hidden");
    resultArea.classList.add("showing");
    loading.classList.add("hidden");
  }, 2000);

  makeCard(name, content, file);
});

function makeCard(name, content, file) {
  resultName.innerText = "From: " + name;
  resultContent.innerText = content;
  const imgElement = document.getElementById("preview1");
  const image = new Image();
  image.src = imgElement.src;
  resultLetter.src = image.src;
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
    });
  };
  reader.readAsDataURL(file);
}
document.getElementById("cropButton").addEventListener("click", function () {
  const canvas = cropper.getCroppedCanvas({
    minWidth: 260,
    minHeight: 240,
    maxWidth: 400,
    maxHeight: 400,
  });
  const dataUrl = canvas.toDataURL();
  const imgElement = document.getElementById(
    "preview" + currentInput.dataset.index
  );
  imgElement.src = dataUrl;
  // imgElement.classList.remove("hidden");

  console.log(imgElement.src);
  console.log(labelFile);
  labelFile.style.backgroundImage = `url('${imgElement.src}')`;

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

backButton.addEventListener("click", () => location.reload());

$("#content").keyup(function (e) {
  let content = $(this).val();

  // 글자수 세기
  if (content.length == 0 || content == "") {
    $(".textCount").text("0자");
  } else {
    $(".textCount").text(content.length + "자");
  }

  // 글자수 제한
  if (content.length > 150) {
    // 200자 부터는 타이핑 되지 않도록
    $(this).val($(this).val().substring(0, 150));
    // 200자 넘으면 알림창 뜨도록
    alert("글자수는 150자까지 입력 가능합니다.");
  }
});
