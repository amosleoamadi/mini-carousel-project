const ImageInput = document.getElementById("theCarosel");
const theNum = document.getElementById("char");

const image = [
  "images/712X384.jpg",
  "images/Artboard-1.gif",
  "images/Artboard-1.png",
  "images/Artboard1-slider.jpg",
  "images/copy-1.gif",
  "images/Desktop_Homepage_Slider__712x384.jpg",
  "images/maybelline.jpg"
]

ImageInput.innerHTML = `<img src="${image[0]}" alt="carousel image">`;

const lessThanBtn = () => {
  let addNum = Number(theNum.innerHTML)
  addNum++;
  let indexChange = addNum % image.length
  theNum.innerHTML = indexChange
  ImageInput.innerHTML = `<img src="${image[indexChange]}" alt="carousel image">`
}

const greaterThan = () => {
  let addNum = Number(theNum.innerHTML)
  addNum--;
  let newIndex = (addNum + image.length) % image.length
  theNum.innerHTML = newIndex;
  ImageInput.innerHTML = `<img src="${image[newIndex]}" alt="carousel image">`
}