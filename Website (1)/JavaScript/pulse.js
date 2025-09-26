// Get the elements
const clickableText = document.getElementById("clickfortop1");
const pulseTarget = document.getElementById("currenttop1");
          
// Add a click event listener
clickableText.addEventListener("click", () => {
 // Add the pulse class
pulseTarget.classList.add("pulse");

// Remove the class after the animation ends
setTimeout(() => {
pulseTarget.classList.remove("pulse");
}, 1000); // Match the duration of the animation (1s)
});