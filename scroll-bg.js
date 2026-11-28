(function () {
  var map = { home:'bg-home', about:'bg-about', skills:'bg-skills',
    achievements:'bg-achievements', projects:'bg-projects', contact:'bg-contact' };
  var layers = {};
  Object.keys(map).forEach(function (k) { layers[map[k]] = document.getElementById(map[k]); });
  var sections = Object.keys(map).map(function (id) { return document.getElementById(id); })
    .filter(Boolean);
  if (!sections.length) return;
  var observer = new IntersectionObserver(function (entries) {
    var center = window.innerHeight / 2;
    var section = entries.filter(function (entry) {
      return entry.isIntersecting;
    }).map(function (entry) {
      return entry.target;
    }).sort(function (a, b) {
      var aBounds = a.getBoundingClientRect();
      var bBounds = b.getBoundingClientRect();
      return Math.abs(aBounds.top + aBounds.height / 2 - center) -
        Math.abs(bBounds.top + bBounds.height / 2 - center);
    })[0];
    if (!section) return;
    var layerId = map[section.id];
    Object.keys(layers).forEach(function (id) {
      if (layers[id]) layers[id].classList.toggle('active', id === layerId);
    });
  }, { threshold: 0, rootMargin: '-45% 0px -45% 0px' });
  sections.forEach(function (sec) { observer.observe(sec); });
})();
