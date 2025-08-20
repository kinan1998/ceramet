// function openNav() {
//   document.getElementById("myNav").style.width = "100%";
// }

// function closeNav() {
//   document.getElementById("myNav").style.width = "0%";
// }
function openNav() {
  document.getElementById("myNav").style.width = "100%";
}

function closeNav() {
  document.getElementById("myNav").style.width = "0%";
}


document.addEventListener("DOMContentLoaded", () => {
  const overlayItems = document.querySelectorAll(".overlay ul li > a");

  overlayItems.forEach(item => {
    item.addEventListener("click", (e) => {
      const parentLi = item.parentElement;
      const submenu = parentLi.querySelector(".submenu");

      if (submenu) {
        e.preventDefault(); 
        parentLi.classList.toggle("open");
      }
    });
  });
});