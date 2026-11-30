(function () {
  const root = document.querySelector(".sh-concept-b");
  if (!root) return;
  window.SohailaMount.mountAll(root, "creative");
  window.SohailaV2.init(root);
})();
