const products = [
  {
    id: 1,
    name: "Trombone",
    price: 50000,
    category: "เครื่องดนตรี",
    image: "img/Trombone.jpg"
  },
  {
    id: 2,
    name: "march",
    price: 2000,
    category: "โน้ตเพลง",
    image: "img/march.jpg"
  },
  {
    id: 3,
    name: "Tuba",
    price: 100000,
    category: "เครื่องดนตรี",
    image: "img/Tuba.jpg"
  },
  {
    id: 4,
    name: "Flute",
    price: 45000,
    category: "เครื่องดนตรี",
    image: "img/Flute.jpg"
  },
  {
    id: 5,
    name: "Bozza",
    price: 25000,
    category: "โน้ตเพลง",
    image: "img/Bozza.jpg"
  },
  {
    id: 6,
    name: "Concerto",
    price: 3000,
    category: "โน้ตเพลง",
    image: "img/Concerto.jpg"
  },
  {
    id: 7,
    name: "Violin",
    price: 1500000,
    category: "เครื่องดนตรี",
    image: "img/Violin.jpg"
  },
  {
    id: 8,
    name: "Timpani",
    price: 12000000,
    category: "เครื่องดนตรี",
    image: "img/Timpani.jpg"
  }
];


let cart = JSON.parse(localStorage.getItem("cart")) || [];
let currentCategory = "ทั้งหมด";
let keyword = "";


function renderProducts(data) {
  const productDiv = document.getElementById("products");
  productDiv.innerHTML = "";
  if (data.length === 0) {
    productDiv.innerHTML = `
      <h2 style="grid-column:1/-1;text-align:center;">
      ไม่พบสินค้า
      </h2>
    `;
    return;
  }


  data.forEach(product => {
    productDiv.innerHTML += `
      <div class="product">
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p class="price">
          ${product.price.toLocaleString()} บาท
        </p>
        <button onclick="addToCart(${product.id})">
          เพิ่มลงตะกร้า
        </button>
      </div>
    `;
  });
}


function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  const item = cart.find(p => p.id === id);
  if (item) {
    item.qty++;
  } else {
    cart.push({
      ...product,
      qty: 1
    });
  }
  updateCart();
}


function updateCart() {
  const cartItems = document.getElementById("cart-items");
  cartItems.innerHTML = "";
  let total = 0;
  cart.forEach(item => {
    total += item.price * item.qty;
    cartItems.innerHTML += `
    <div class="cart-item">
        <div class="cart-info">
            <img src="${item.image}" width="60">
            <div>
                <strong>${item.name}</strong>
                <br>
                ${item.price.toLocaleString()} บาท
            </div>
        </div>
        <div>
            <button class="qty-btn"
            onclick="changeQty(${item.id},-1)">
            -
            </button>


            <span>${item.qty}</span>
            <button class="qty-btn"
            onclick="changeQty(${item.id},1)">
            +
            </button>


            <button class="qty-btn remove"
            onclick="removeItem(${item.id})">
            ×
            </button>
        </div>
    </div>
    `;
  });


  document.getElementById("total-price").innerText =
    total.toLocaleString();
  document.getElementById("cart-count").innerText =
    cart.reduce((sum, item) => sum + item.qty, 0);
  localStorage.setItem("cart", JSON.stringify(cart));


}


function changeQty(id, value) {
  const item = cart.find(p => p.id === id);
  if (!item) return;
  item.qty += value;
  if (item.qty <= 0) {
    cart = cart.filter(p => p.id !== id);
  }
  updateCart();
}


function removeItem(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}


function filterProducts(category) {
  currentCategory = category;
  applyFilter();
}


function applyFilter() {
  let data = [...products];
  if (currentCategory !== "ทั้งหมด") {
    data = data.filter(
      p => p.category === currentCategory
    );
  }


  if (keyword !== "") {
    data = data.filter(
      p => p.name.toLowerCase().includes(keyword)
    );
  }
  renderProducts(data);
}


document
.getElementById("search")
.addEventListener("keyup", function(e){
  keyword = e.target.value.toLowerCase();
  applyFilter();
});


updateCart();
renderProducts(products);
