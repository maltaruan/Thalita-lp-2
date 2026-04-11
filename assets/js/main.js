document.addEventListener('DOMContentLoaded', function () {
  // Intersection Observer for Scroll Animations
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
        // Optional: observer.unobserve(entry.target) if you only want it to animate once
      }
    });
  }, { root: null, rootMargin: '0px', threshold: 0.1 });
  
  document.querySelectorAll('.animate-on-scroll').forEach(function (el) { 
    observer.observe(el); 
  });
});
