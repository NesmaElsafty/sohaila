(function () {
  const root = document.querySelector(".rd-a");
  if (!root) return;
  window.SohailaRedesignMount.mountAll(root, "editorial");
  window.SohailaRedesign.init(root);
})();
