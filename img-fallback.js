// Tự tìm ảnh: thử lần lượt .webp, .jpg, .jpeg, .png cho cùng một tên file.
// Ví dụ data-img="img/fsn" sẽ thử img/fsn.webp, img/fsn.jpg, ...
(function () {
  const EXT = ["webp", "jpg", "jpeg", "png"];
  const hasExt = (s) => /\.\w{3,4}$/.test(s);

  window.tryImage = function (base, ok, fail) {
    if (hasExt(base)) {
      const im = new Image();
      im.onload = () => ok(base);
      im.onerror = () => fail && fail();
      im.src = base;
      return;
    }
    let i = 0;
    const next = () => {
      if (i >= EXT.length) { fail && fail(); return; }
      const url = base + "." + EXT[i++];
      const im = new Image();
      im.onload = () => ok(url);
      im.onerror = next;
      im.src = url;
    };
    next();
  };

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("img[data-img]").forEach((img) => {
      window.tryImage(img.dataset.img, (u) => { img.src = u; }, () => img.remove());
    });
  });
})();
