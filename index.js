let productNameInput = document.getElementById('ProductName');
let productPriceInput = document.getElementById('ProductPrice');
let productDescInput = document.getElementById('ProductDesc');
let productCategoryInput = document.getElementById('ProductCategory');
let searchInput = document.getElementById('searchInput');

let addProductBtn = document.getElementById('addProduct');
let updateProductBtn = document.getElementById('updateProduct');

let tbody = document.getElementById('tbody');

let products = [];
let currentProductId = null;

if (localStorage.getItem('ourProducts')) {
    products = JSON.parse(localStorage.getItem('ourProducts'));
}

displayProducts(products);

function addProduct() {
    let name = productNameInput.value.trim();
    let price = parseFloat(productPriceInput.value);
    let desc = productDescInput.value.trim();
    let category = productCategoryInput.value.trim();

    if (!name || isNaN(price) || price <= 0 || !desc || !category) {
        toast("Please fill all fields with valid data", "#ef4444");
        return;
    }

    let product = {
        id: Date.now(),
        name,
        price,
        description: desc,
        category
    };

    products.push(product);
    saveAndRefresh();
    clearInputs();
    toast("Product created successfully", "#22c55e");
}

function displayProducts(list) {
    let box = "";
    for (let i = 0; i < list.length; i++) {
        box += `
        <tr>
            <td><span class="text-muted fw-bold">${i + 1}</span></td>
            <td>${list[i].name}</td>
            <td><span class="badge bg-success-subtle text-success">$${list[i].price}</span></td>
            <td><small class="text-muted">${list[i].description}</small></td>
            <td><span class="badge bg-primary-subtle text-primary">${list[i].category}</span></td>
            <td>
                <div class="d-flex justify-content-end gap-2">
                    <button class="btn btn-action btn-primary" onclick="setUpdate(${list[i].id})">
                        <i class="fa-solid fa-pen-to-square"></i>
                    </button>
                    <button class="btn btn-action btn-danger" onclick="deleteProduct(${list[i].id})">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </div>
            </td>
        </tr>
        `;
    }
    tbody.innerHTML = box || `<tr><td colspan="6" class="p-5 text-muted">No products found in inventory</td></tr>`;
}

function deleteProduct(id) {
    if (!confirm("Are you sure you want to delete this product?")) return;
    products = products.filter(p => p.id !== id);
    saveAndRefresh();
    toast("Product removed", "#ef4444");
}

function searchProducts(term) {
    let value = term.trim().toLowerCase();
    let filtered = products.filter(p =>
        p.name.toLowerCase().includes(value) ||
        p.category.toLowerCase().includes(value)
    );
    displayProducts(filtered);
}

function setUpdate(id) {
    let product = products.find(p => p.id === id);
    if (!product) return;

    productNameInput.value = product.name;
    productPriceInput.value = product.price;
    productDescInput.value = product.description;
    productCategoryInput.value = product.category;

    addProductBtn.classList.add("d-none");
    updateProductBtn.classList.remove("d-none");
    currentProductId = id;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateProduct() {
    let name = productNameInput.value.trim();
    let price = parseFloat(productPriceInput.value);
    let desc = productDescInput.value.trim();
    let category = productCategoryInput.value.trim();

    if (!name || isNaN(price) || price <= 0 || !desc || !category) {
        toast("Please enter valid updates", "#f59e0b");
        return;
    }

    let index = products.findIndex(p => p.id === currentProductId);
    if (index !== -1) {
        products[index] = { id: currentProductId, name, price, description: desc, category };
        saveAndRefresh();
        clearInputs();
        addProductBtn.classList.remove("d-none");
        updateProductBtn.classList.add("d-none");
        currentProductId = null;
        toast("Changes saved successfully", "#3b82f6");
    }
}

function saveAndRefresh() {
    localStorage.setItem("ourProducts", JSON.stringify(products));
    displayProducts(products);
}

function clearInputs() {
    productNameInput.value = "";
    productPriceInput.value = "";
    productDescInput.value = "";
    productCategoryInput.value = "";
}

function toast(text, color) {
    if (window.Toastify) {
        Toastify({
            text,
            duration: 2500,
            gravity: "bottom",
            position: "right",
            style: { background: color, borderRadius: "10px" }
        }).showToast();
    }
}

addProductBtn.onclick = addProduct;
updateProductBtn.onclick = updateProduct;
