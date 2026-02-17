let products = [];

// Load and Render
async function fetchProducts() {
    const res = await fetch('/api/products');
    products = await res.json();
    renderGrid(products);
}

function renderGrid(data) {
    const grid = document.getElementById('productGrid');
    document.getElementById('count').innerText = data.length;
    grid.innerHTML = data.map(p => `
        <div class="card">
            <img src="${p.image || 'https://via.placeholder.com/300'}" class="card-img" alt="product">
            <div class="card-info">
                <div class="card-title">${p.name}</div>
                <div class="card-price">$${p.price}</div>
                <div style="margin-top: 1rem;">
                    <button onclick="openEdit(${p.id})" class="btn-text" style="color:var(--primary)">Edit</button>
                    <button onclick="deleteProduct(${p.id})" class="btn-text" style="color:#ef4444">Delete</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Live Search Filter
function filterProducts() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const filtered = products.filter(p => p.name.toLowerCase().includes(query));
    renderGrid(filtered);
}

// Image Preview in Modal
function updatePreview() {
    const url = document.getElementById('image').value;
    const preview = document.getElementById('imagePreview');
    preview.src = url || 'https://via.placeholder.com/150?text=No+Image';
}

// Modal Toggle Logic
function toggleModal(mode = 'add') {
    const modal = document.getElementById('modal');
    modal.style.display = modal.style.display === 'flex' ? 'none' : 'flex';
    if(mode === 'add') {
        document.getElementById('modalTitle').innerText = "Add New Product";
        document.getElementById('editId').value = '';
        document.getElementById('name').value = '';
        document.getElementById('price').value = '';
        document.getElementById('image').value = '';
        updatePreview();
    }
}

// Add/Edit Save
async function saveProduct() {
    const id = document.getElementById('editId').value;
    const payload = {
        name: document.getElementById('name').value,
        price: document.getElementById('price').value,
        image: document.getElementById('image').value
    };

    const method = id ? 'PUT' : 'POST';
    const url = id ? `/api/products/${id}` : '/api/products';

    await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });

    toggleModal();
    fetchProducts();
}

function openEdit(id) {
    const p = products.find(x => x.id == id);
    document.getElementById('editId').value = p.id;
    document.getElementById('name').value = p.name;
    document.getElementById('price').value = p.price;
    document.getElementById('image').value = p.image;
    document.getElementById('modalTitle').innerText = "Edit Product";
    updatePreview();
    toggleModal('edit');
}

async function deleteProduct(id) {
    if(confirm("Are you sure?")) {
        await fetch(`/api/products/${id}`, { method: 'DELETE' });
        fetchProducts();
    }
}

fetchProducts();