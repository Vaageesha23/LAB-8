// Base Product class
class Product {
  constructor(id, name, category, price, image, meta = {}) {
    this.id = id;
    this.name = name;
    this.category = category;
    this.price = price;
    this.image = image;
    this.meta = meta;
  }

  displayPrice() {
    return `₹${this.price.toFixed(2)}`;
  }

  details() {
    return `${this.name} — ${this.category}`;
  }
}

// Subclasses
class Electronic extends Product {
  constructor(id, name, price, image, brand, warrantyYears) {
    super(id, name, 'Electronics', price, image, { brand, warrantyYears });
  }

  details() {
    const { brand, warrantyYears } = this.meta;
    return `${this.name} by ${brand} — ${warrantyYears} year warranty`;
  }
}

class Book extends Product {
  constructor(id, name, price, image, author, pages) {
    super(id, name, 'Books', price, image, { author, pages });
  }

  details() {
    const { author, pages } = this.meta;
    return `${this.name} by ${author} — ${pages} pages`;
  }
}

class Clothing extends Product {
  constructor(id, name, price, image, sizeOptions, material) {
    super(id, name, 'Clothing', price, image, { sizeOptions, material });
  }

  details() {
    const { material } = this.meta;
    return `${this.name} — ${material}`;
  }
}

// Sample products
const products = [
  new Electronic(1, 'Aurora Headphones', 2499.0, 'https://images.unsplash.com/photo-1518444025057-3c9a6f8a4d34?auto=format&fit=crop&w=400&q=60', 'Auralux', 2),
  new Book(2, 'Tiny Habits', 399.0, 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=400&q=60', 'B. F. Author', 224),
  new Clothing(3, 'Comfy Hoodie', 1199.0, 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=400&q=60', ['S','M','L','XL'], 'Organic cotton'),
  new Electronic(4, 'Pocket Speaker', 1499.0, 'https://images.unsplash.com/photo-1518444025137-7b2b8cc0bcd5?auto=format&fit=crop&w=400&q=60', 'BeatBox', 1),
  new Book(5, 'Learning JS', 499.0, 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=400&q=60', 'Coder X', 420)
];

// DOM references
const grid = document.getElementById('productGrid');
const template = document.getElementById('product-card-template');
const categoryFilter = document.getElementById('categoryFilter');
const themeBtn = document.getElementById('themeToggle');

function populateCategoryFilter(items) {
  const cats = ['all', ...new Set(items.map(p => p.category))];
  cats.forEach(cat => {
    const option = document.createElement('option');
    option.value = cat;
    option.textContent = cat[0].toUpperCase() + cat.slice(1);
    categoryFilter.appendChild(option);
  });
}

function render(productsToRender) {
  grid.innerHTML = '';
  productsToRender.forEach(p => {
    const node = template.content.cloneNode(true);
    node.querySelector('.title').textContent = p.name;
    node.querySelector('.meta').textContent = p.details();
    node.querySelector('.price').textContent = p.displayPrice();
    const img = node.querySelector('img.thumb');
    img.src = p.image;
    img.alt = p.name;

    node.querySelector('.add-cart').addEventListener('click', () => {
      alert(`${p.name} added to cart!`);
    });
    node.querySelector('.details').addEventListener('click', () => {
      alert(p.details());
    });

    grid.appendChild(node);
  });
}

function toggleTheme() {
  const body = document.body;
  const current = body.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  if (next === 'dark') body.setAttribute('data-theme', 'dark');
  else body.removeAttribute('data-theme');
}

themeBtn.addEventListener('click', toggleTheme);
categoryFilter.addEventListener('change', (e) => {
  const val = e.target.value;
  if (val === 'all') render(products);
  else render(products.filter(p => p.category === val));
});

// Initialize
populateCategoryFilter(products);
render(products);
