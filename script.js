// ========== STATE & STORAGE ==========
const AppState = {
  slideIndex: 0,
  sliderInterval: null,
  isAnimating: false,
  user: JSON.parse(localStorage.getItem('amz_user') || 'null'),
  cart: JSON.parse(localStorage.getItem('amz_cart') || '[]'),
  wishlist: JSON.parse(localStorage.getItem('amz_wishlist') || '[]'),
  orders: JSON.parse(localStorage.getItem('amz_orders') || '[]'),
  darkMode: localStorage.getItem('amz_dark') === 'true',

  products: {
    row1: [
      { id: 'p1', name: "Car Vacuum Cleaner", price: 1299, old: 2499, img: "box1.jpg", category: "Home & Kitchen", rating: 4.2, desc: "Powerful suction for your car. Portable and easy to use." },
      { id: 'p2', name: "Microfibre Duster", price: 349, old: 599, img: "box2.jpg", category: "Home & Kitchen", rating: 4.0, desc: "Soft microfibre duster for dust-free home." },
      { id: 'p3', name: "Air Purifier", price: 8999, old: 12999, img: "box3.jpg", category: "Home & Kitchen", rating: 4.5, desc: "HEPA filter air purifier for clean air." },
      { id: 'p4', name: "Essential Oil Diffuser", price: 899, old: 1499, img: "box4.jpg", category: "Home & Kitchen", rating: 4.1, desc: "Aroma diffuser with LED light." }
    ],
    row2: [
      { id: 'p5', name: "Non-Stick Pan Set", price: 1299, old: 2999, img: "box5.jpg", category: "Home & Kitchen", rating: 4.3, desc: "3-piece non-stick cookware set." },
      { id: 'p6', name: "Premium Bed Sheets", price: 899, old: 1999, img: "box6.jpg", category: "Home & Kitchen", rating: 4.0, desc: "Soft cotton double bed sheet." },
      { id: 'p7', name: "Water Bottle 1L", price: 399, old: 799, img: "box7.jpg", category: "Home & Kitchen", rating: 4.2, desc: "BPA-free stainless steel bottle." },
      { id: 'p8', name: "Cookware Set", price: 2499, old: 4999, img: "box8.jpg", category: "Home & Kitchen", rating: 4.4, desc: "Complete cookware set for kitchen." }
    ],
    row3: [
      { id: 'p9', name: "Men's Slim Jeans", price: 1299, old: 2499, img: "box9.jpg", category: "Fashion", rating: 4.1, desc: "Stretchable slim fit denim jeans." },
      { id: 'p10', name: "Women's Kurti", price: 599, old: 1299, img: "box10.jpg", category: "Fashion", rating: 4.3, desc: "Designer printed kurti for women." },
      { id: 'p11', name: "Running Shoes", price: 1999, old: 3999, img: "box11.jpg", category: "Fashion", rating: 4.2, desc: "Lightweight running shoes." },
      { id: 'p12', name: "Leather Wallet", price: 499, old: 999, img: "box12.jpg", category: "Fashion", rating: 4.0, desc: "Genuine leather wallet." }
    ],
    row4: [
      { id: 'p13', name: "Wireless Mouse", price: 399, old: 799, img: "box13.jpg", category: "Computers", rating: 4.3, desc: "2.4GHz wireless mouse." },
      { id: 'p14', name: "Gaming Keyboard", price: 1899, old: 3499, img: "box14.jpg", category: "Computers", rating: 4.5, desc: "RGB mechanical gaming keyboard." },
      { id: 'p15', name: "Laptop Stand", price: 1099, old: 1999, img: "box15.jpg", category: "Computers", rating: 4.2, desc: "Adjustable aluminium laptop stand." },
      { id: 'p16', name: "USB-C Hub", price: 1499, old: 2999, img: "box16.jpg", category: "Computers", rating: 4.1, desc: "7-in-1 USB-C hub with HDMI." }
    ]
  },
  phones: [
    { id: 'p21', name: "Apple iPhone 17 Pro", price: 179900, old: 199900, img: "box21.jpg", category: "Mobiles", rating: 4.8, desc: "Latest iPhone with A19 chip." },
    { id: 'p22', name: "Samsung Galaxy S26", price: 79999, old: 99999, img: "box22.jpg", category: "Mobiles", rating: 4.6, desc: "Flagship Samsung with S Pen." },
    { id: 'p23', name: "OnePlus Nord 5", price: 33999, old: 49999, img: "box23.jpg", category: "Mobiles", rating: 4.4, desc: "5G smartphone with fast charging." },
    { id: 'p24', name: "iQOO 15", price: 72999, old: 89999, img: "box24.jpg", category: "Mobiles", rating: 4.5, desc: "Gaming phone with Snapdragon." }
  ]
};

const ALL_PRODUCTS = [
  ...AppState.products.row1, ...AppState.products.row2,
  ...AppState.products.row3, ...AppState.products.row4,
  ...AppState.phones
];

const ORDER_STEPS = [
  { key: 'Confirmed',       icon: 'fa-check-circle',  color: '#067D62', label: 'Order Confirmed' },
  { key: 'Packed',          icon: 'fa-box',           color: '#f08804', label: 'Packed' },
  { key: 'Shipped',         icon: 'fa-truck',         color: '#007185', label: 'Shipped' },
  { key: 'Out for Delivery', icon: 'fa-shipping-fast', color: '#8a2be2', label: 'Out for Delivery' },
  { key: 'Delivered',       icon: 'fa-home',          color: '#067D62', label: 'Delivered' }
];
const COURIERS = ['Delhivery', 'BlueDart', 'Amazon Logistics', 'Ekart', 'XpressBees'];

// ========== HELPERS ==========
const formatPrice = (n) => '₹' + n.toLocaleString('en-IN');
const save = (key, val) => localStorage.setItem(key, JSON.stringify(val));
const toast = (msg, type = 'success') => {
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2500);
};
const escapeHtml = (s) => {
  const d = document.createElement('div'); d.textContent = s; return d.innerHTML;
};
const randomFrom = (arr) => arr[Math.floor(Math.random() * arr.length)];
const randomTrackingId = () => 'AWB' + Math.random().toString().slice(2, 12).toUpperCase();
const randomDeliveryDays = () => Math.floor(Math.random() * 4) + 2;

// ========== ORDER STATUS ENGINE ==========
class OrderTracker {
  static init() { setInterval(() => this.tick(), 15000); }

  static tick() {
    if (!AppState.orders.length) return;
    let changed = false;
    AppState.orders.forEach(order => {
      if (order.cancelled || order.returned) return;
      if (order.statusIndex >= ORDER_STEPS.length - 1) return;
      if (Math.random() < 0.35) {
        order.statusIndex += 1;
        const step = ORDER_STEPS[order.statusIndex];
        order.status = step.key;
        order.statusHistory = order.statusHistory || [];
        order.statusHistory.push({
          status: step.key,
          time: new Date().toLocaleString('en-IN'),
          location: this.getLocation(step.key)
        });
        if (step.key === 'Delivered') {
          order.deliveredOn = new Date().toLocaleString('en-IN');
        }
        changed = true;
      }
    });
    if (changed) {
      save('amz_orders', AppState.orders);
      Orders.render();
    }
  }

  static getLocation(status) {
    const locs = {
      'Confirmed': 'Seller Warehouse',
      'Packed': 'Sorting Center, ' + randomFrom(['Mumbai', 'Delhi', 'Bengaluru', 'Kolkata', 'Hyderabad']),
      'Shipped': 'In Transit - ' + randomFrom(['Nagpur Hub', 'Pune Hub', 'Jaipur Hub']),
      'Out for Delivery': 'Local Delivery Center',
      'Delivered': 'Delivered to Customer'
    };
    return locs[status] || 'In Transit';
  }

  static getProgressPercent(order) {
    if (order.cancelled) return 0;
    if (order.returned) return 100;
    return Math.round((order.statusIndex / (ORDER_STEPS.length - 1)) * 100);
  }
}

// ========== CART ==========
class Cart {
  static add(product) {
    const existing = AppState.cart.find(i => i.id === product.id);
    if (existing) existing.qty += 1;
    else AppState.cart.push({ ...product, qty: 1 });
    save('amz_cart', AppState.cart);
    this.render(); this.updateBadge();
    toast(`✓ ${product.name} added to cart`);
  }
  static remove(id) {
    AppState.cart = AppState.cart.filter(i => i.id !== id);
    save('amz_cart', AppState.cart);
    this.render(); this.updateBadge();
    toast('Item removed', 'error');
  }
  static changeQty(id, delta) {
    const item = AppState.cart.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) return this.remove(id);
    save('amz_cart', AppState.cart);
    this.render(); this.updateBadge();
  }
  static total() { return AppState.cart.reduce((s, i) => s + i.price * i.qty, 0); }
  static count() { return AppState.cart.reduce((s, i) => s + i.qty, 0); }
  static updateBadge() {
    const el = document.getElementById('cart-count');
    if (el) el.textContent = this.count();
  }
  static render() {
    const box = document.getElementById('cart-items');
    if (!box) return;
    if (!AppState.cart.length) {
      box.innerHTML = '<p style="text-align:center;color:#888;padding:20px;">Your cart is empty 🛒</p>';
      document.getElementById('cart-total').textContent = '₹0';
      return;
    }
    box.innerHTML = AppState.cart.map(i => `
      <div class="cart-item">
        <img src="${i.img}" alt="${escapeHtml(i.name)}" onerror="this.src='https://via.placeholder.com/70'">
        <div class="cart-item-info">
          <h4>${escapeHtml(i.name)}</h4>
          <div class="price">${formatPrice(i.price)}</div>
          <div class="qty-controls">
            <button onclick="Cart.changeQty('${i.id}', -1)">−</button>
            <span>${i.qty}</span>
            <button onclick="Cart.changeQty('${i.id}', 1)">+</button>
          </div>
          <button class="remove-btn" onclick="Cart.remove('${i.id}')">Remove</button>
        </div>
      </div>
    `).join('');
    document.getElementById('cart-total').textContent = formatPrice(this.total());
  }
}

// ========== WISHLIST ==========
class Wishlist {
  static toggle(product) {
    const idx = AppState.wishlist.findIndex(i => i.id === product.id);
    if (idx > -1) {
      AppState.wishlist.splice(idx, 1);
      toast('Removed from wishlist', 'error');
    } else {
      AppState.wishlist.push(product);
      toast(`❤️ ${product.name} added to wishlist`);
    }
    save('amz_wishlist', AppState.wishlist);
    this.render(); this.updateBadge();
  }
  static updateBadge() {
    const el = document.getElementById('wishlist-count');
    if (el) el.textContent = AppState.wishlist.length;
  }
  static render() {
    const box = document.getElementById('wishlist-items');
    if (!box) return;
    if (!AppState.wishlist.length) {
      box.innerHTML = '<p style="text-align:center;color:#888;padding:20px;">Wishlist is empty ❤️</p>';
      return;
    }
    box.innerHTML = AppState.wishlist.map(i => `
      <div class="wish-item">
        <img src="${i.img}" alt="${escapeHtml(i.name)}" onerror="this.src='https://via.placeholder.com/70'">
        <div class="cart-item-info">
          <h4>${escapeHtml(i.name)}</h4>
          <div class="price">${formatPrice(i.price)}</div>
          <button class="primary-btn" style="padding:6px 10px;font-size:0.8rem;margin-top:6px;" onclick="Cart.add({id:'${i.id}',name:'${escapeHtml(i.name)}',price:${i.price},img:'${i.img}'})">Add to Cart</button>
          <button class="remove-btn" onclick="Wishlist.toggle({id:'${i.id}'})">Remove</button>
        </div>
      </div>
    `).join('');
  }
}

// ========== ORDERS ==========
class Orders {
  static place(order) {
    AppState.orders.unshift(order);
    save('amz_orders', AppState.orders);
    this.render();
  }

  static render() {
    const box = document.getElementById('orders-items');
    if (!box) return;
    if (!AppState.orders.length) {
      box.innerHTML = '<p style="text-align:center;color:#888;padding:20px;">No orders yet 📦</p>';
      return;
    }
    box.innerHTML = AppState.orders.map(o => this.renderOrder(o)).join('');
  }

  static renderOrder(o) {
    const step = ORDER_STEPS[o.statusIndex] || ORDER_STEPS[0];
    const progress = OrderTracker.getProgressPercent(o);
    const isDelivered = o.statusIndex >= ORDER_STEPS.length - 1;
    const isCancelled = !!o.cancelled;
    const isReturned = !!o.returned;

    const timeline = ORDER_STEPS.map((s, idx) => {
      const done = idx <= o.statusIndex && !isCancelled;
      const active = idx === o.statusIndex && !isCancelled && !isReturned;
      const hist = (o.statusHistory || []).find(h => h.status === s.key);
      return `
        <div class="track-step ${done ? 'done' : ''} ${active ? 'active' : ''}">
          <div class="track-dot" style="background:${done ? s.color : '#ddd'};">
            <i class="fas ${s.icon}"></i>
          </div>
          <div class="track-info">
            <div class="track-label">${s.label}</div>
            ${hist ? `<div class="track-meta">${hist.time}</div><div class="track-loc">${hist.location}</div>` : ''}
          </div>
        </div>
      `;
    }).join('');

    let actionButtons = '';
    if (isCancelled) {
      actionButtons = `<div class="cancelled-badge"><i class="fas fa-ban"></i> Order Cancelled</div>`;
    } else if (isReturned) {
      actionButtons = `
        <div class="returned-badge"><i class="fas fa-undo"></i> Return Requested</div>
        <div class="refund-status"><i class="fas fa-check-circle"></i> Refund Status: ${o.refundStatus || 'Processing...'}</div>
      `;
    } else if (isDelivered) {
      actionButtons = `<button class="return-btn" onclick="Orders.openReturn('${o.id}')"><i class="fas fa-undo"></i> Return Order</button>`;
    } else {
      actionButtons = `<button class="cancel-btn" onclick="Orders.cancel('${o.id}')"><i class="fas fa-times"></i> Cancel Order</button>`;
    }

    return `
      <div class="order-card ${isDelivered ? 'delivered' : ''} ${isCancelled ? 'cancelled' : ''}">
        <div class="order-top">
          <div>
            <div class="order-id">#${o.id}</div>
            <div class="order-date">${o.date}</div>
          </div>
          <div class="order-status" style="background:${isCancelled ? '#888' : isReturned ? '#8a2be2' : step.color};">
            <i class="fas ${isCancelled ? 'fa-ban' : isReturned ? 'fa-undo' : step.icon}"></i> ${isCancelled ? 'Cancelled' : isReturned ? 'Returned' : step.key}
          </div>
        </div>

        <div class="order-meta">
          <span><i class="fas fa-truck"></i> ${o.courier}</span>
          <span><i class="fas fa-barcode"></i> ${o.trackingId}</span>
          <span><i class="fas fa-credit-card"></i> ${o.payment}</span>
        </div>

        <div class="order-progress">
          <div class="progress-bar" style="width:${progress}%"></div>
        </div>

        <div class="order-eta">
          ${isCancelled
            ? `<i class="fas fa-ban" style="color:#888;"></i> This order was cancelled`
            : isReturned
              ? `<i class="fas fa-undo" style="color:#8a2be2;"></i> Return request submitted`
              : isDelivered
                ? `<i class="fas fa-check-circle" style="color:#067D62;"></i> Delivered on ${o.deliveredOn}`
                : `<i class="fas fa-calendar-check" style="color:#007185;"></i> Estimated Delivery: <b>${o.eta}</b>`
          }
        </div>

        <div class="order-items-list">
          ${o.items.map(i => `
            <div class="order-line">
              <img src="${i.img}" alt="" onerror="this.src='https://via.placeholder.com/40'">
              <span class="order-line-name">${escapeHtml(i.name)}</span>
              <span class="order-line-qty">x${i.qty}</span>
              <span class="order-line-price">${formatPrice(i.price * i.qty)}</span>
            </div>
          `).join('')}
        </div>

        <div class="order-total">Total: <b>${formatPrice(o.total)}</b></div>

        <div class="order-actions">
          <button class="track-btn" onclick="Orders.toggleTrack('${o.id}')">
            <i class="fas fa-map-marker-alt"></i> Track Order
          </button>
          ${actionButtons}
        </div>

        <div class="track-timeline" id="track-${o.id}" style="display:none;">
          ${timeline}
          <div class="track-address"><i class="fas fa-map-pin"></i> ${escapeHtml(o.address)}</div>
        </div>
      </div>
    `;
  }

  static toggleTrack(id) {
    const el = document.getElementById('track-' + id);
    if (el) el.style.display = el.style.display === 'none' ? 'block' : 'none';
  }

  static cancel(id) {
    const order = AppState.orders.find(o => o.id === id);
    if (!order) return;
    if (order.statusIndex >= ORDER_STEPS.length - 1) {
      return toast('Cannot cancel delivered order', 'error');
    }
    if (!confirm(`Cancel order #${id}?`)) return;
    order.cancelled = true;
    order.status = 'Cancelled';
    order.cancelledOn = new Date().toLocaleString('en-IN');
    order.refundStatus = order.payment === 'COD' ? 'No payment made (COD)' : 'Refund initiated (3-5 days)';
    save('amz_orders', AppState.orders);
    this.render();
    toast('❌ Order cancelled');
  }

  static openReturn(id) {
    const order = AppState.orders.find(o => o.id === id);
    if (!order) return;
    document.getElementById('return-order-info').textContent = `Order #${id} — ${formatPrice(order.total)}`;
    document.getElementById('return-modal').classList.add('active');
    document.getElementById('return-form').dataset.orderId = id;
  }

  static processReturn(id, reason) {
    const order = AppState.orders.find(o => o.id === id);
    if (!order) return;
    order.returned = true;
    order.returnReason = reason;
    order.returnedOn = new Date().toLocaleString('en-IN');
    order.refundStatus = 'Refund initiated (3-5 days)';
    save('amz_orders', AppState.orders);
    this.render();
    toast('🔄 Return request submitted');
  }
}

// ========== PRODUCT DETAIL ==========
class ProductDetail {
  static show(product) {
    const modal = document.getElementById('product-modal');
    const body = document.getElementById('product-detail-body');
    const isWished = AppState.wishlist.some(i => i.id === product.id);
    const placeholder = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Crect fill='%23f0f0f0' width='300' height='300'/%3E%3C/svg%3E`;

    body.innerHTML = `
      <div class="product-detail">
        <img src="${product.img}" alt="${escapeHtml(product.name)}" class="product-detail-img"
             onerror="this.src='${placeholder}'">
        <div class="product-detail-info">
          <h2>${escapeHtml(product.name)}</h2>
          <div class="rating">⭐ ${product.rating} · ${product.category}</div>
          <div>
            <span class="price">${formatPrice(product.price)}</span>
            <span class="old-price">M.R.P: ${formatPrice(product.old)}</span>
          </div>
          <p class="desc">${escapeHtml(product.desc || 'High quality product with best features.')}</p>
          <p class="desc"><b>In Stock</b> — Free delivery available.</p>
          <div class="btn-row">
            <button class="primary-btn" onclick='Cart.add(${JSON.stringify(product).replace(/'/g, "&apos;")})'>
              <i class="fas fa-shopping-cart"></i> Add to Cart
            </button>
            <button class="wish-btn" onclick='Wishlist.toggle(${JSON.stringify(product).replace(/'/g, "&apos;")}); ProductDetail.show(${JSON.stringify(product).replace(/'/g, "&apos;")})'>
              <i class="fas fa-heart"></i>
            </button>
          </div>
        </div>
      </div>
    `;
    modal.classList.add('active');
  }
}

// ========== ADMIN ==========
class Admin {
  static open() {
    document.getElementById('admin-drawer').classList.add('active');
    document.getElementById('overlay').classList.add('active');
    this.render();
  }

  static render() {
    const box = document.getElementById('admin-content');
    if (!box) return;

    const orders = AppState.orders;
    const totalRevenue = orders.filter(o => !o.cancelled && !o.returned).reduce((s, o) => s + o.total, 0);
    const delivered = orders.filter(o => o.statusIndex >= ORDER_STEPS.length - 1 && !o.cancelled && !o.returned).length;
    const cancelled = orders.filter(o => o.cancelled).length;
    const returned = orders.filter(o => o.returned).length;

    const stats = `
      <div class="admin-stats">
        <div class="admin-stat"><div class="num">${orders.length}</div><div class="label">Total Orders</div></div>
        <div class="admin-stat"><div class="num">${formatPrice(totalRevenue)}</div><div class="label">Revenue</div></div>
        <div class="admin-stat"><div class="num">${delivered}</div><div class="label">Delivered</div></div>
        <div class="admin-stat"><div class="num">${cancelled}</div><div class="label">Cancelled</div></div>
      </div>
    `;

    const list = orders.length
      ? orders.map(o => {
          const isDelivered = o.statusIndex >= ORDER_STEPS.length - 1;
          const color = o.cancelled ? '#888' : o.returned ? '#8a2be2' : (ORDER_STEPS[o.statusIndex]?.color || '#067D62');
          const label = o.cancelled ? 'Cancelled' : o.returned ? 'Returned' : o.status;
          return `
            <div class="admin-order">
              <div class="head">
                <span>#${o.id}</span>
                <span class="status-pill" style="background:${color};">${label}</span>
              </div>
              <div>${o.items.length} item(s) • ${formatPrice(o.total)}</div>
              <div style="color:#888;font-size:0.75rem;">${o.date} • ${o.payment}</div>
              <div style="color:#555;font-size:0.75rem;">Courier: ${o.courier} • ${o.trackingId}</div>
              ${o.returned ? `<div style="color:#8a2be2;font-size:0.75rem;">Return: ${o.returnReason}</div>` : ''}
            </div>
          `;
        }).join('')
      : '<p style="text-align:center;color:#888;padding:20px;">No orders yet 📦</p>';

    box.innerHTML = stats + `<h3 style="margin-bottom:8px;">All Orders</h3>` + list;
  }
}

// ========== SLIDER ==========
class Slider {
  constructor() {
    this.slider = document.getElementById('slider');
    this.slides = document.querySelectorAll('.slide');
    this.dotsContainer = document.getElementById('dots-container');
    this.prevBtn = document.querySelector('.prev');
    this.nextBtn = document.querySelector('.next');
    this.sliderInterval = null;
    if (!this.slider || !this.slides.length) return;
    this.init();
  }
  init() { this.createDots(); this.attachEventListeners(); this.startAutoSlide(); }
  createDots() {
    if (!this.dotsContainer) return;
    this.dotsContainer.innerHTML = '';
    this.slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = i === 0 ? 'dot active' : 'dot';
      dot.addEventListener('click', () => this.goToSlide(i));
      this.dotsContainer.appendChild(dot);
    });
  }
  updateDots() {
    document.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === AppState.slideIndex));
  }
  goToSlide(index) {
    if (AppState.isAnimating) return;
    AppState.slideIndex = (index + this.slides.length) % this.slides.length;
    AppState.isAnimating = true;
    this.slider.style.transform = `translateX(-${AppState.slideIndex * 100}%)`;
    this.updateDots();
    setTimeout(() => AppState.isAnimating = false, 500);
    this.startAutoSlide();
  }
  nextSlide() { this.goToSlide(AppState.slideIndex + 1); }
  prevSlide() { this.goToSlide(AppState.slideIndex - 1); }
  startAutoSlide() {
    if (this.sliderInterval) clearInterval(this.sliderInterval);
    this.sliderInterval = setInterval(() => this.nextSlide(), 3000);
  }
  attachEventListeners() {
    this.prevBtn?.addEventListener('click', () => this.prevSlide());
    this.nextBtn?.addEventListener('click', () => this.nextSlide());
    document.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') this.prevSlide();
      if (e.key === 'ArrowRight') this.nextSlide();
    });
  }
  destroy() { if (this.sliderInterval) clearInterval(this.sliderInterval); }
}

// ========== PRODUCT CARD ==========
class ProductRenderer {
  static renderCards(categoryKey, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const products = AppState.products[categoryKey];
    container.innerHTML = '';
    products.forEach((p, i) => container.appendChild(this.createCard(p, i)));
  }

  static createCard(product, delay = 0) {
    const card = document.createElement('div');
    card.className = 'card';
    card.style.animationDelay = `${delay * 0.08}s`;
    const isWished = AppState.wishlist.some(i => i.id === product.id);
    const placeholder = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Crect fill='%23f0f0f0' width='300' height='300'/%3E%3C/svg%3E`;

    card.innerHTML = `
      <div class="card-image-wrapper" onclick='ProductDetail.show(${JSON.stringify(product).replace(/'/g, "&apos;")})' style="cursor:pointer;">
        <img src="${product.img}" alt="${escapeHtml(product.name)}" loading="lazy"
             onerror="this.src='${placeholder}'">
      </div>
      <div class="card-content">
        <h3 class="card-title" onclick='ProductDetail.show(${JSON.stringify(product).replace(/'/g, "&apos;")})' style="cursor:pointer;">${escapeHtml(product.name)}</h3>
        <div class="card-price">${formatPrice(product.price)}</div>
        <div class="card-old-price">M.R.P: ${formatPrice(product.old)}</div>
        <span class="card-badge">⭐ ${product.rating}</span>
        <div style="display:flex;gap:6px;margin-top:8px;">
          <button class="primary-btn" style="padding:6px 10px;font-size:0.8rem;" onclick='Cart.add(${JSON.stringify(product).replace(/'/g, "&apos;")})'>Add to Cart</button>
          <button style="background:transparent;border:1px solid #ccc;border-radius:6px;padding:6px 10px;cursor:pointer;color:${isWished ? '#B12704' : '#555'};" onclick='Wishlist.toggle(${JSON.stringify(product).replace(/'/g, "&apos;")})'>
            <i class="fas fa-heart"></i>
          </button>
        </div>
      </div>
    `;
    return card;
  }

  static renderSearch(results, query) {
    const container = document.querySelector('.container');
    container.innerHTML = `
      <h2 class="section-title">Search results for "${escapeHtml(query)}" (${results.length})</h2>
      <div class="row" id="search-row"></div>
    `;
    const row = document.getElementById('search-row');
    if (!results.length) {
      row.innerHTML = '<p style="padding:20px;color:#888;">No products found 😔</p>';
      return;
    }
    results.forEach((p, i) => row.appendChild(this.createCard(p, i)));
  }
}

// ========== SEARCH ==========
class SearchHandler {
  static init() {
    const input = document.getElementById('search-input');
    const btn = document.getElementById('search-btn');
    const cat = document.getElementById('search-category');
    if (!input || !btn) return;

    const doSearch = () => {
      const q = input.value.trim().toLowerCase();
      const category = cat.value;
      if (q.length < 2) return toast('⚠️ Enter at least 2 characters', 'error');
      let results = ALL_PRODUCTS.filter(p =>
        (category === 'All' || p.category === category) &&
        (p.name.toLowerCase().includes(q))
      );
      if (!results.length) {
        results = ALL_PRODUCTS.filter(p => p.name.toLowerCase().includes(q));
      }
      ProductRenderer.renderSearch(results, q);
      window.scrollTo({ top: 400, behavior: 'smooth' });
    };

    btn.addEventListener('click', doSearch);
    input.addEventListener('keypress', e => { if (e.key === 'Enter') doSearch(); });
  }
}

// ========== CHECKOUT ==========
class Checkout {
  static init() {
    const modal = document.getElementById('checkout-modal');
    document.getElementById('checkout-btn')?.addEventListener('click', () => {
      if (!AppState.cart.length) return toast('Cart is empty', 'error');
      document.getElementById('checkout-subtotal').textContent = formatPrice(Cart.total());
      document.getElementById('checkout-total').textContent = formatPrice(Cart.total());
      modal.classList.add('active');
    });
    document.getElementById('close-checkout')?.addEventListener('click', () => modal.classList.remove('active'));

    document.getElementById('checkout-form')?.addEventListener('submit', e => {
      e.preventDefault();
      const payment = document.querySelector('input[name="payment"]:checked').value;
      const address = `${document.getElementById('ship-name').value}, ${document.getElementById('ship-address').value}, ${document.getElementById('ship-city').value} - ${document.getElementById('ship-pin').value}`;

      const etaDate = new Date();
      etaDate.setDate(etaDate.getDate() + randomDeliveryDays());
      const now = new Date().toLocaleString('en-IN');

      const order = {
        id: 'ORD' + Date.now().toString().slice(-6),
        date: now,
        items: [...AppState.cart],
        total: Cart.total(),
        payment,
        address,
        courier: randomFrom(COURIERS),
        trackingId: randomTrackingId(),
        eta: etaDate.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }),
        status: 'Confirmed',
        statusIndex: 0,
        statusHistory: [{ status: 'Confirmed', time: now, location: 'Seller Warehouse' }],
        deliveredOn: null
      };

      Orders.place(order);
      AppState.cart = [];
      save('amz_cart', AppState.cart);
      Cart.render(); Cart.updateBadge();

      modal.classList.remove('active');
      document.getElementById('cart-drawer').classList.remove('active');
      document.getElementById('overlay').classList.remove('active');
      toast(`🎉 Order placed! #${order.id}`);
      setTimeout(() => {
        document.getElementById('orders-drawer').classList.add('active');
        document.getElementById('overlay').classList.add('active');
        Orders.render();
      }, 800);
    });
  }
}

// ========== AUTH ==========
class Auth {
  static init() {
    const modal = document.getElementById('login-modal');
    document.getElementById('nav-account')?.addEventListener('click', () => {
      if (AppState.user) {
        if (confirm('Logout?')) {
          AppState.user = null;
          localStorage.removeItem('amz_user');
          this.updateUI();
          toast('Logged out');
        }
      } else {
        modal.classList.add('active');
      }
    });
    document.getElementById('close-login')?.addEventListener('click', () => modal.classList.remove('active'));
    document.getElementById('login-form')?.addEventListener('submit', e => {
      e.preventDefault();
      AppState.user = {
        name: document.getElementById('login-name').value,
        email: document.getElementById('login-email').value
      };
      save('amz_user', AppState.user);
      modal.classList.remove('active');
      this.updateUI();
      toast(`Welcome, ${AppState.user.name}!`);
    });
    this.updateUI();
  }
  static updateUI() {
    const el = document.getElementById('user-greeting');
    if (el) el.textContent = AppState.user ? `Hello, ${AppState.user.name}` : 'Hello, Sign in';
  }
}

// ========== DRAWER CONTROL ==========
class Drawers {
  static init() {
    const overlay = document.getElementById('overlay');
    const open = (id) => {
      document.getElementById(id).classList.add('active');
      overlay.classList.add('active');
    };
    const closeAll = () => {
      ['cart-drawer', 'wishlist-drawer', 'orders-drawer', 'admin-drawer'].forEach(id =>
        document.getElementById(id).classList.remove('active'));
      overlay.classList.remove('active');
    };

    document.getElementById('nav-cart')?.addEventListener('click', () => { Cart.render(); open('cart-drawer'); });
    document.getElementById('nav-wishlist')?.addEventListener('click', () => { Wishlist.render(); open('wishlist-drawer'); });
    document.getElementById('nav-orders')?.addEventListener('click', () => { Orders.render(); open('orders-drawer'); });
    document.getElementById('nav-admin')?.addEventListener('click', () => Admin.open());

    document.getElementById('close-cart')?.addEventListener('click', closeAll);
    document.getElementById('close-wishlist')?.addEventListener('click', closeAll);
    document.getElementById('close-orders')?.addEventListener('click', closeAll);
    document.getElementById('close-admin')?.addEventListener('click', closeAll);
    overlay?.addEventListener('click', closeAll);
  }
}

// ========== DARK MODE ==========
class DarkMode {
  static init() {
    if (AppState.darkMode) document.body.classList.add('dark');
    document.getElementById('nav-dark')?.addEventListener('click', () => {
      document.body.classList.toggle('dark');
      AppState.darkMode = document.body.classList.contains('dark');
      localStorage.setItem('amz_dark', AppState.darkMode);
      toast(AppState.darkMode ? '🌙 Dark mode on' : '☀️ Light mode on');
    });
  }
}

// ========== MAIN ==========
class App {
  static init() {
    window.sliderInstance = new Slider();

    Object.entries(AppState.products).forEach(([rowId]) =>
      ProductRenderer.renderCards(rowId, rowId));

    const container = document.querySelector('.container');
    const phoneSection = document.createElement('div');
    phoneSection.innerHTML = `
      <h2 class="section-title">Featured phones | Up to ₹10,000 off</h2>
      <div class="row" id="row-phones"></div>
    `;
    container.appendChild(phoneSection);
    const phoneRow = document.getElementById('row-phones');
    AppState.phones.forEach((p, i) => phoneRow.appendChild(ProductRenderer.createCard(p, i)));

    Cart.updateBadge();
    Wishlist.updateBadge();
    Cart.render();
    Wishlist.render();
    Orders.render();
    SearchHandler.init();
    Checkout.init();
    Auth.init();
    Drawers.init();
    DarkMode.init();
    OrderTracker.init();

    // Modal close handlers
    document.getElementById('close-product')?.addEventListener('click', () =>
      document.getElementById('product-modal').classList.remove('active'));
    document.getElementById('close-return')?.addEventListener('click', () =>
      document.getElementById('return-modal').classList.remove('active'));

    // Return form submit
    document.getElementById('return-form')?.addEventListener('submit', e => {
      e.preventDefault();
      const id = e.target.dataset.orderId;
      const reason = document.querySelector('input[name="return-reason"]:checked')?.value;
      Orders.processReturn(id, reason);
      document.getElementById('return-modal').classList.remove('active');
    });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => App.init());
} else {
  App.init();
}

window.changeSlide = (dir) => {
  if (window.sliderInstance) dir > 0 ? window.sliderInstance.nextSlide() : window.sliderInstance.prevSlide();
};
window.Cart = Cart;
window.Wishlist = Wishlist;
window.Orders = Orders;
window.ProductDetail = ProductDetail;