const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

// * 기본 옵션
const lineWidth = document.getElementById("line-width");
const modeBtn = document.getElementById("mode-btn");
const color = document.getElementById("color");
const colorOptions = Array.from(document.querySelectorAll(".color-option"));
const eraserBtn = document.getElementById("eraser-btn");

// * 특수옵션
const fileInput = document.getElementById("file");
const textInput = document.getElementById("text");
const saveBtn = document.getElementById("save");

const CANVAS_WIDTH = 800;
const CANVAS_HEIGHT = 800;

canvas.width = CANVAS_WIDTH;
canvas.height = CANVAS_HEIGHT;
ctx.lineWidth = lineWidth.value;
ctx.lineCap = "round";

let isPainting = false; // 기본값
let isFilling = false;

canvas.addEventListener("mousedown", startPainting); // 그리기 시작
canvas.addEventListener("mousemove", onMove); // 그리는 중
canvas.addEventListener("mouseup", cancelPainting); // 그리기 종료
canvas.addEventListener("mouseleave", cancelPainting); // 그리기 종료

lineWidth.addEventListener("change", onLineWidthChange); // 굵기 설정
modeBtn.addEventListener("click", onModeClick);
canvas.addEventListener("click", onCanvasClick);
color.addEventListener("change", onColorChange);
colorOptions.forEach((color) => {
  color.addEventListener("click", onColorClick);
});
eraserBtn.addEventListener("click", onResetClick);
fileInput.addEventListener("change", onFileChange);
canvas.addEventListener("dblclick", onDoubleClick);
saveBtn.addEventListener("click", onSaveClick);

function startPainting() {
  isPainting = true;
}

function onMove(event) {
  if (isPainting) {
    ctx.lineTo(event.offsetX, event.offsetY);
    ctx.stroke();
    return;
  }
  ctx.moveTo(event.offsetX, event.offsetY);
}

function cancelPainting() {
  isPainting = false;
  ctx.beginPath();
}

function onLineWidthChange(event) {
  ctx.lineWidth = event.target.value;
}

function onModeClick() {
  if (isFilling) {
    isFilling = false;
    modeBtn.innerText = "채우기";
  } else {
    isFilling = true;
    modeBtn.innerText = "그리기";
  }
}

function onCanvasClick() {
  if (isFilling) {
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  }
}

function onColorChange(event) {
  ctx.strokeStyle = event.target.value;
  ctx.fillStyle = event.target.value;
}

function onColorClick(event) {
  const colorValue = event.target.dataset.color;
  ctx.strokeStyle = colorValue;
  ctx.fillStyle = colorValue;
  color.value = colorValue;
}

function onResetClick() {
  ctx.strokeStyle = "#fff";
  isFilling = false;
  modeBtn.innerText = "채우기";
}

function onFileChange(event) {
  const file = event.target.files[0];
  const url = URL.createObjectURL(file); // 파일 → 임시 URL
  const image = new Image(); // 이미지 객체 생성
  image.src = url;
  image.onload = function () {
    ctx.drawImage(image, 0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    fileInput.value = null;
  };
}

function onDoubleClick(event) {
  const text = textInput.value;
  if (text !== "") {
    ctx.save();
    ctx.lineWidth = 1;
    ctx.font = "48px serif";
    ctx.fillText(text, event.offsetX, event.offsetY);
    ctx.restore();
  }
}

function onSaveClick() {
  const url = canvas.toDataURL;
  const a = document.createElement("a");
  a.href = url;
  a.download = "myDrawing.png";
  a.click();
}
