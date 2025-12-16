const STORAGE_KEY = "products";
let editIndex = null; 
let sliderIndex = 0;

// -- ---
function getProducts() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

function saveProducts(p) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
}

// -----
function saveProduct() {
    const name = document.getElementById('p-name').value;
    const price = document.getElementById('p-price').value;
    const category = document.getElementById('p-category').value;
    const image = document.getElementById('p-image').value;

    if (!name || !price || !image) {
        alert("الرجاء ملء جميع الحقول");
        return;
    }

    let list = getProducts();
    const newProduct = { name, price: Number(price), category, image };

    if (editIndex !== null) {
        
        list[editIndex] = newProduct;
        editIndex = null;
        document.querySelector('.btn-add').innerText = "save Product";
    } else {
        
        list.push(newProduct);
    }

    saveProducts(list);
    resetForm();
    renderAdminTable();
    alert("تم الحفظ بنجاح");
}

// ---
function setupEdit(index) {
    let list = getProducts();
    const p = list[index];

    document.getElementById('p-name').value = p.name;
    document.getElementById('p-price').value = p.price;
    document.getElementById('p-category').value = p.category;
    document.getElementById('p-image').value = p.image;

    editIndex = index; 
    document.querySelector('.btn-add').innerText = "Update Product";
    window.scrollTo(0, 0); 
}

// ------
function resetForm() {
    document.getElementById('p-name').value = "";
    document.getElementById('p-price').value = "";
    document.getElementById('p-image').value = "";
    editIndex = null;
}

// -----
function deleteProduct(index) {
    if (confirm("هل أنت متأكد من حذف هذا المنتج؟")) {
        let list = getProducts();
        list.splice(index, 1);
        saveProducts(list);
        renderAdminTable();
        if (document.getElementById('products-display')) {
            renderProducts(list);
        }
    }
}

// --- ---
function renderAdminTable() {
    const tbody = document.getElementById('admin-table-body');
    if (!tbody) return;
    const list = getProducts();

    tbody.innerHTML = list.map((p, index) => `
        <tr>
            <td><img src="${p.image}" width="50" style="border-radius:5px"></td>
            <td>${p.name}</td>
            <td>${p.category}</td>
            <td>$${p.price}</td>
            <td>
                <button class="btn-edit" onclick="setupEdit(${index})">Edit</button>
                <button class="btn-delete" onclick="deleteProduct(${index})">Delete</button>
            </td>
        </tr>
    `).join('');
}

// -----
function renderProducts(list) {
    const productsDiv = document.getElementById("products-display");
    if (!productsDiv) return;
    productsDiv.innerHTML = list.map(p => `
        <div class="product-card">
            <img src="${p.image}">
            <div class="product-info">
                <div class="product-cat">${p.category}</div>
                <h3>${p.name}</h3>
                <div class="product-price">$${p.price}</div>
            </div>
        </div>
    `).join('');
}

function renderSlider() {
    const sliderWrapper = document.getElementById("sliderWrapper");
    const list = getProducts();
    if (!sliderWrapper || list.length === 0) return;
    const p = list[sliderIndex];
    sliderWrapper.innerHTML = `
    <div class="slide-item" style="min-width: 100%;">
      <img src="${p.image}" style="width: 100%; height: 400px; object-fit: cover;">
      <div class="slide-caption">
        <h2>${p.name}</h2>
        <p style="color: var(--primary)">Price: $${p.price}</p>
      </div>
    </div>
  `;
}

function moveSlider(direction) {
    const list = getProducts();
    if (list.length === 0) return;
    sliderIndex = (sliderIndex + direction + list.length) % list.length;
    renderSlider();
}

function filterProducts() {
    const search = document.getElementById('search-input').value.toLowerCase();
    const cat = document.getElementById('filter-category').value;
    const sort = document.getElementById('sort-price').value;
    let list = getProducts();
    let filtered = list.filter(p => {
        return (cat === 'all' || p.category.toLowerCase() === cat.toLowerCase()) &&
            p.name.toLowerCase().includes(search);
    });
    if (sort === 'low') filtered.sort((a, b) => a.price - b.price);
    if (sort === 'high') filtered.sort((a, b) => b.price - a.price);
    renderProducts(filtered);
}

window.onload = () => {
    const allProducts = getProducts();
    renderProducts(allProducts);
    renderSlider();
    renderAdminTable();
};