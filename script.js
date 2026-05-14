const ORDER_URL = "https://sriramkannan2005.github.io/The-Chai-Time-POS/";

const CATEGORY_META = {
  "Milk":          { emoji: "☕", label: "Tea, Coffee & Milk" },
  "Mojito":        { emoji: "🍹", label: "Mojito" },
  "Desserts":      { emoji: "🍨", label: "Desserts & Ice Cream" },
  "Burgers":       { emoji: "🍔", label: "Burgers" },
  "Pizza":         { emoji: "🍕", label: "Pizza" },
  "Maggi":         { emoji: "🍜", label: "Maggi" },
  "Sandwich":      { emoji: "🥪", label: "Sandwich" },
  "Rice":          { emoji: "🍚", label: "Rice" },
  "Chats":         { emoji: "🥘", label: "Chats & Street Food" },
  "Bread Omelette":{ emoji: "🍳", label: "Bread & Omelette" },
  "Buns":          { emoji: "🫓", label: "Buns" },
  "French Fries":  { emoji: "🍟", label: "French Fries" },
  "Fried Items":   { emoji: "🧆", label: "Fried Items & Snacks" }
};

let allMenuData = [];
let groupedMenuData = {};

async function loadMenu() {
  const loading = document.getElementById('menu-loading');
  try {
    const response = await fetch('menu.json');
    if (!response.ok) throw new Error('Failed to load menu');
    const data = await response.json();
    
    // filter enabled true
    allMenuData = data.filter(item => item.enabled === true);
    
    // group by category
    groupedMenuData = {};
    allMenuData.forEach(item => {
      if (!groupedMenuData[item.category]) {
        groupedMenuData[item.category] = [];
      }
      groupedMenuData[item.category].push(item);
    });
    
    // sort each category
    for (let cat in groupedMenuData) {
      groupedMenuData[cat].sort((a, b) => a.priority - b.priority);
    }
    
    renderCategories(groupedMenuData);
    renderMenu(groupedMenuData);
    
    loading.style.display = 'none';
    
    // Setup search listener after menu is rendered
    document.getElementById('menu-search').addEventListener('input', (e) => {
      filterBySearch(e.target.value);
    });
    
  } catch (error) {
    loading.textContent = 'Sorry, failed to load menu. Please try again later.';
    console.error('Error loading menu:', error);
  }
}

function renderCategories(grouped) {
  const grid = document.getElementById('category-grid');
  grid.innerHTML = '';
  
  for (let cat in grouped) {
    if (!CATEGORY_META[cat]) continue;
    
    const count = grouped[cat].length;
    const meta = CATEGORY_META[cat];
    
    const card = document.createElement('div');
    card.className = 'category-card';
    card.onclick = () => {
      document.getElementById(`menu-cat-${cat.replace(/\s+/g, '-')}`).scrollIntoView({ behavior: 'smooth' });
    };
    
    card.innerHTML = `
      <div class="cat-emoji">${meta.emoji}</div>
      <div class="cat-name">${meta.label}</div>
      <div class="cat-count">${count} items</div>
    `;
    grid.appendChild(card);
  }
}

function renderMenu(grouped) {
  const tabsContainer = document.getElementById('menu-tabs');
  const menuContainer = document.getElementById('menu-container');
  
  // Render tabs
  for (let cat in grouped) {
    if (!CATEGORY_META[cat]) continue;
    
    const btn = document.createElement('button');
    btn.className = 'tab-btn';
    btn.dataset.category = cat;
    btn.textContent = CATEGORY_META[cat].label;
    btn.onclick = () => filterByTab(cat, btn);
    tabsContainer.appendChild(btn);
  }
  
  // All tab listener
  document.querySelector('.tab-btn[data-category="all"]').onclick = function() {
    filterByTab('all', this);
  };
  
  // Render sections
  for (let cat in grouped) {
    if (!CATEGORY_META[cat]) continue;
    
    const section = document.createElement('div');
    section.className = 'menu-category-section';
    section.id = `menu-cat-${cat.replace(/\s+/g, '-')}`;
    section.dataset.category = cat;
    
    const heading = document.createElement('h3');
    heading.className = 'menu-category-title';
    heading.innerHTML = `<span>${CATEGORY_META[cat].emoji}</span> ${CATEGORY_META[cat].label}`;
    section.appendChild(heading);
    
    const grid = document.createElement('div');
    grid.className = 'item-grid';
    
    grouped[cat].forEach((item, index) => {
      const card = document.createElement('div');
      card.className = 'item-card fade-in';
      card.style.transitionDelay = `${(index % 4) * 0.1}s`;
      
      card.innerHTML = `
        <div class="item-img-wrapper">
          <img src="${item.imageUrl}" alt="${item.nameEn}" class="item-img" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
          <span class="emoji-fallback" style="display:none;">${CATEGORY_META[cat].emoji}</span>
        </div>
        <div class="item-details">
          <h3 class="item-name">${item.nameEn}</h3>
          <p class="tamil">${item.nameTa}</p>
          <div class="item-price">₹${item.sellingPrice}</div>
          <a href="${ORDER_URL}" target="_blank" class="btn-order-item">Order Now →</a>
        </div>
      `;
      grid.appendChild(card);
    });
    
    section.appendChild(grid);
    menuContainer.appendChild(section);
  }
  
  // re-init animations for new elements
  initAnimations();
}

function filterByTab(category, btnElement) {
  // Update active tab
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  btnElement.classList.add('active');
  
  // Filter sections
  const sections = document.querySelectorAll('.menu-category-section');
  sections.forEach(sec => {
    if (category === 'all' || sec.dataset.category === category) {
      sec.style.display = 'block';
    } else {
      sec.style.display = 'none';
    }
  });
  
  // Scroll to menu
  const menuHeader = document.querySelector('.menu-header');
  menuHeader.scrollIntoView({ behavior: 'smooth' });
}

function filterBySearch(query) {
  query = query.toLowerCase().trim();
  const sections = document.querySelectorAll('.menu-category-section');
  let totalMatches = 0;
  
  sections.forEach(sec => {
    const cards = sec.querySelectorAll('.item-card');
    let secHasMatch = false;
    
    cards.forEach(card => {
      const nameEn = card.querySelector('.item-name').textContent.toLowerCase();
      const nameTa = card.querySelector('.tamil').textContent.toLowerCase();
      
      if (nameEn.includes(query) || nameTa.includes(query)) {
        card.style.display = 'flex';
        secHasMatch = true;
        totalMatches++;
      } else {
        card.style.display = 'none';
      }
    });
    
    // Hide section entirely if no matches inside
    if (secHasMatch) {
      sec.style.display = 'block';
    } else {
      sec.style.display = 'none';
    }
  });
  
  // Handle no results
  let noResultsMsg = document.getElementById('no-results-msg');
  if (totalMatches === 0) {
    if (!noResultsMsg) {
      noResultsMsg = document.createElement('div');
      noResultsMsg.id = 'no-results-msg';
      noResultsMsg.className = 'no-results';
      noResultsMsg.textContent = 'No items found matching your search.';
      document.getElementById('menu-container').appendChild(noResultsMsg);
    }
    noResultsMsg.style.display = 'block';
  } else if (noResultsMsg) {
    noResultsMsg.style.display = 'none';
  }
}

function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
  
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
  
  // Close menu on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });
}

function initAnimations() {
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
  });
}

function initContact() {
  const form = document.getElementById('contact-form');
  const successMsg = document.getElementById('form-success');
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const message = document.getElementById('message').value;
    
    if (name && phone.length === 10 && message) {
      // Simulate form submission
      successMsg.classList.remove('hidden');
      form.reset();
      
      setTimeout(() => {
        successMsg.classList.add('hidden');
      }, 5000);
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  loadMenu();
  initNavbar();
  initAnimations();
  initContact();
});
