// List of interactive elements
const popup = document.getElementById("sharePop");
const triangle = document.querySelector(".triangle");
const toggleReset = document.getElementById("shareBtn");

function toggleShare() {
  // Toggle the active class on the popup and triangle
  popup.classList.toggle("active");
  triangle.classList.toggle("active");
  
  // If the popup is active, add a click event listener to the document to close it when clicking outside
  if (popup.classList.contains("active")) {
    document.addEventListener("click", closePopup);
  } else {
    document.removeEventListener("click", closePopup);
  }
}

function closePopup(event) {
  // Check if the click is outside the popup and the toggle button
  if (!popup.contains(event.target) && !toggleReset.contains(event.target)) {
    popup.classList.remove("active");
    triangle.classList.remove("active");
    document.removeEventListener("click", closePopup);
  }
}