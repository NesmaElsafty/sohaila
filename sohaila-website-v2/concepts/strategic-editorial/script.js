(function () {
  const root = document.querySelector(".sh-concept-a");
  if (!root) return;
  window.SohailaMount.mountAll(root, "editorial");
  window.SohailaV2.init(root);
})();
