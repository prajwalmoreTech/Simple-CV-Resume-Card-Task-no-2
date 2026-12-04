
document.getElementById("contactBtn").addEventListener("click", function () {
  document.querySelector("section:last-of-type").scrollIntoView({
    behavior: "smooth"
  });
});

document.getElementById("topBtn").addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});
