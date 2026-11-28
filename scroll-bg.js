(function () {
  var map = { home:'bg-home', about:'bg-about', skills:'bg-skills',
    achievements:'bg-achievements', projects:'bg-projects', contact:'bg-contact' };
  var layers = {};
  Object.keys(map).forEach(function (k) { layers[map[k]] = document.getElementById(map[k]); });
  var sections = Object.keys(map).map(function (id) { return document.getElementById(id); })
    .filter(Boolean);
  if (!sections.length) return;
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        var layerId = map[entry.target.id];
        Object.values(layers).forEach(function (l) { if (l) l.classList.remove('active'); });
        if (layers[layerId]) layers[layerId].classList.add('active');
      }
    });
  }, { threshold: 0.35, rootMargin: '-10% 0px -10% 0px' });
  sections.forEach(function (sec) { observer.observe(sec); });
})();
