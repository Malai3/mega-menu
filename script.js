const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
const body = document.querySelector('body');

mobileNavToggle.addEventListener('click', function() {
  body.classList.toggle('mobile-nav-active');
  this.classList.toggle('bi-list');
  this.classList.toggle('bi-x');
});

document.querySelectorAll('.navmenu .dropdown > a').forEach(navDropdown => {
  navDropdown.addEventListener('click', function(e) {
    if (window.innerWidth < 1200) {
      e.preventDefault();
      
      const megaMenuContent = this.nextElementSibling;
      // 'active-dropdown' class toggle karenge
      megaMenuContent.classList.toggle('active-dropdown');
      
      // Chevron icon rotate
      const icon = this.querySelector('.toggle-dropdown');
      if(icon) icon.classList.toggle('bi-chevron-up');
    }
  });
});
document.addEventListener('DOMContentLoaded', function() {
  const megaToggle = document.querySelector('.megamenu-toggle');
  const megaMenu = document.querySelector('.megamenu');

  if (megaToggle) {
    megaToggle.addEventListener('click', function(e) {
      if (window.innerWidth < 1200) {
        e.preventDefault();
        megaMenu.classList.toggle('active-mega');
      }
    });
  }

  // Click outside to close (Optional but better)
  document.addEventListener('click', function(e) {
    if (!megaMenu.contains(e.target) && megaMenu.classList.contains('active-mega')) {
      megaMenu.classList.remove('active-mega');
    }
  });
});

// testomonila section     
new Swiper('.testimonial-slider', {
  speed: 600,
  loop: true,
  autoplay: {
    delay: 5000,
    disableOnInteraction: false
  },
  slidesPerView: 'auto',
  pagination: {
    el: '.swiper-pagination',
    type: 'bullets',
    clickable: true
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  breakpoints: {
    320: {
      slidesPerView: 1,
      spaceBetween: 40
    },
    1200: {
      slidesPerView: 3,
      spaceBetween: 20
    }
  }
});
// porfolio section


/**
 * Portfolio Isotope and Filtering
 */
window.addEventListener('load', () => {
  let portfolioContainer = document.querySelector('.portfolio-container');
  
  if (portfolioContainer) {
    // 1. Initialize Isotope
    let portfolioIsotope = new Isotope(portfolioContainer, {
      itemSelector: '.portfolio-item',
      layoutMode: 'fitRows'
    });

    // 2. Filter logic
    let portfolioFilters = document.querySelectorAll('#portfolio-flters li');

    portfolioFilters.forEach(el => {
      el.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Active class change karna
        portfolioFilters.forEach(filter => filter.classList.remove('filter-active'));
        this.classList.add('filter-active');

        // Filtering apply karna
        portfolioIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        
        // Animation refresh
        if (typeof AOS !== 'undefined') {
          AOS.refresh();
        }
      });
    });

    // 3. Extra check: Agar images slow load hon to layout fix karein
    setTimeout(() => {
      portfolioIsotope.layout();
    }, 500);
  }
});

// pricing section

document.addEventListener('DOMContentLoaded', function() {
  const switchInput = document.querySelector('.pricing-toggle input');
  const monthlyPrices = document.querySelectorAll('.price-monthly');
  const yearlyPrices = document.querySelectorAll('.price-yearly');
  const monthlyLabel = document.querySelector('.monthly');
  const yearlyLabel = document.querySelector('.yearly');

  switchInput.addEventListener('change', function() {
    if (this.checked) {
      // Show Yearly
      monthlyPrices.forEach(p => p.style.display = 'none');
      yearlyPrices.forEach(p => p.style.display = 'block');
      yearlyLabel.classList.add('active');
      monthlyLabel.classList.remove('active');
    } else {
      // Show Monthly
      monthlyPrices.forEach(p => p.style.display = 'block');
      yearlyPrices.forEach(p => p.style.display = 'none');
      monthlyLabel.classList.add('active');
      yearlyLabel.classList.remove('active');
    }
  });
});
// faq section
document.querySelectorAll('.faq-header').forEach(header => {
  header.addEventListener('click', () => {
    const currentItem = header.parentElement;
    
    // Agar aap chahte hain ke ek waqt mein ek hi khule (Accordion effect):
    /*
    document.querySelectorAll('.faq-item').forEach(item => {
      if(item !== currentItem) item.classList.remove('faq-active');
    });
    */

    currentItem.classList.toggle('faq-active');
  });
});

// arroe
const backToTop = document.querySelector('#back-to-top');

if (backToTop) {
  const toggleBacktotop = () => {
    if (window.scrollY > 100) {
      backToTop.classList.add('active');
    } else {
      backToTop.classList.remove('active');
    }
  }
  
  window.addEventListener('load', toggleBacktotop);
  window.addEventListener('scroll', toggleBacktotop);
}

// preloader
window.addEventListener("load", function() {
  const preloader = document.getElementById("preloader");
  preloader.classList.add("loader-hidden");
});