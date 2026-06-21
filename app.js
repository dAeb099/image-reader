const input = document.querySelector("input");
const output = document.querySelector("#bottom");
let imgsArray = [];

const deleteImg = (index) => {
  imgsArray.splice(index, 1);
  displayImgs();
};

const displayImgs = () => {
  let imgs = "";
  imgsArray.forEach((img, index) => {
    imgs += `
    <div class="image">
      <img src="${URL.createObjectURL(img)}" alt="image">
      <p onclick="deleteImg(${index})" class="delete">Delete</p>
    </div>
    `;
  });
  output.innerHTML = imgs;
};

input.addEventListener("change", () => {
  const file = input.files;
  imgsArray.push(file[0]);
  displayImgs();
});
