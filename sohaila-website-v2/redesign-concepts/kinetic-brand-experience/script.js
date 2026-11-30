(function () {
  const root = document.querySelector(".rd-b");
  if (!root) return;
  window.SohailaRedesignMount.mountAll(root, "kinetic");
  window.SohailaRedesign.init(root);
})();
