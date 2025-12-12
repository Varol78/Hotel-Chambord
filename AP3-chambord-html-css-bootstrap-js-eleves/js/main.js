// console.log("Hello, World!");

// Affiche chaque section lorsque l'utilisateur fait défiler la page
document.addEventListener("DOMContentLoaded", function () {
  const sections = document.querySelectorAll("section");

  function handleScroll() {
    sections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        section.classList.add("fade-in");
      }
    });
  }

  window.addEventListener("scroll", handleScroll);
  handleScroll();
});

document.addEventListener('DOMContentLoaded', function(){
  // Fermer le menu mobile après clic sur un lien
  const navbarCollapse = document.getElementById('navbarSupportedContent');
  if(navbarCollapse){
    navbarCollapse.addEventListener('click', function(e){
      const target = e.target.closest('a');
      if(target && window.getComputedStyle(document.querySelector('.navbar-toggler')).display !== 'none'){
        const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse) || new bootstrap.Collapse(navbarCollapse, {toggle:false});
        bsCollapse.hide();
      }
    });
  }

  // Amélioration : focus sur l'élément target après scroll
  if('scrollBehavior' in document.documentElement.style){
    window.addEventListener('hashchange', function(){
      const el = document.getElementById(location.hash.replace('#',''));
      if(el) el.focus({preventScroll:true});
    });
  }
});
