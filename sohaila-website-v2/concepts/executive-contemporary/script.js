(function () {
  const root = document.querySelector(".sh-concept-c");
  if (!root) return;
  window.SohailaMount.mountAll(root, "executive");
  window.SohailaV2.init(root);
})();
