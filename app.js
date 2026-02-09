const btn_menu = document.querySelector(".bir");
const btn_menu2 = document.querySelector(".ikki");
const menu = document.querySelector(".hmb");
btn_menu.addEventListener("click", () => {
  menu.classList.toggle("active");
});
btn_menu2.addEventListener("click", () => {
  menu.classList.toggle("active");
});
btn_menu2.addEventListener("click", () => {
  btn_menu.classList.toggle("none");
});
btn_menu.addEventListener("click", () => {
  btn_menu2.classList.toggle("none");
});
 
// btn_menu.onclick = (btn_menu, btn_menu2) => {
//   replace(btn_menu, btn_menu2);
// };
// btn_menu2.onclick = (btn_menu, btn_menu2) => {
//   replace(btn_menu2, btn_menu);
// };
btn_menu.addEventListener("click", () => {
  menu.classList.add("active");

  btn_menu.style.display = "none";
  btn_menu2.style.display = "block";
});

btn_menu2.addEventListener("click", () => {
  menu.classList.remove("active");

  btn_menu2.style.display = "none";
  btn_menu.style.display = "block";
});
