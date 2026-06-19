function on(element) {
  element.style.backgroundColor = "#3b4598";
}
function out(element) {
  element.style.backgroundColor = "#2d4ff9";
}
function change(button_id, img_id) {
  var button_id = document.getElementById(button_id);
  var img_id = document.getElementById(img_id);
  if (button_id.innerText === "Make A Change") {
    button_id.innerText = "Change Back";
    img_id.src = "./images/alt-features.png";
  } else {
    button_id.innerText = "Make A Change";
    img_id.src = "./images/about.jpg";
  }
}
function addNewCard() {
  // 1. Find the container where weather cards live
  var container = document.querySelector(".cards");

  var cardHTML = `
     <div class="card">
          <img src="./images/features.png" />
          <p>
            We provide modern, technology-driven solutions tailored to help you
            adapt, compete, and thrive in an ever-evolving market.
          </p>
        </div>
  `;

  // 4. Append the new card into the container
  container.insertAdjacentHTML("beforeend", cardHTML);
}
