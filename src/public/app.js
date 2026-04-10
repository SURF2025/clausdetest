const API_URL = '';

// Tab switching
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const tab = btn.dataset.tab;
        switchTab(tab);
    });
});

function switchTab(tab) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));

    document.querySelector(`[data-tab="${tab}"]`).classList.add('active');
    document.getElementById(`${tab}-tab`).classList.add('active');

    loadData(tab);
}

// Toast notifications
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast ${type} show`;
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// API calls
async function apiCall(endpoint, method = 'GET', data = null) {
    const options = {
        method,
        headers: {
            'Content-Type': 'application/json'
        }
    };
    if (data) {
        options.body = JSON.stringify(data);
    }

    const response = await fetch(`${API_URL}${endpoint}`, options);
    if (!response.ok) {
        const error = await response.text();
        throw new Error(error || `HTTP ${response.status}`);
    }
    return method === 'DELETE' && response.status === 204 ? null : response.json();
}

// Load data
async function loadData(type) {
    const container = document.getElementById(`${type}s-list`);
    container.innerHTML = '<div class="empty-state">Loading...</div>';

    try {
        const data = await apiCall(`/${type}s`);
        renderList(type, data);
    } catch (error) {
        container.innerHTML = `<div class="empty-state">Error loading ${type}s</div>`;
        showToast(`Failed to load ${type}s`, 'error');
    }
}

// Render lists
function renderList(type, items) {
    const container = document.getElementById(`${type}s-list`);

    if (!items || items.length === 0) {
        container.innerHTML = `<div class="empty-state">No ${type}s found. Create one above!</div>`;
        return;
    }

    container.innerHTML = items.map(item => createItemHTML(type, item)).join('');
}

function createItemHTML(type, item) {
    switch(type) {
        case 'user':
            return `
                <div class="item" data-id="${item.id}">
                    <div class="item-content">
                        <div class="item-title">${escapeHtml(item.name)}</div>
                        <div class="item-subtitle">${escapeHtml(item.email)}</div>
                    </div>
                    <div class="item-actions">
                        <button class="btn btn-edit" onclick="editUser(${item.id}, '${escapeHtml(item.name)}', '${escapeHtml(item.email)}')">Edit</button>
                        <button class="btn btn-delete" onclick="deleteItem('user', ${item.id})">Delete</button>
                    </div>
                </div>
            `;
        case 'task':
            return `
                <div class="item" data-id="${item.id}">
                    <div class="item-content">
                        <div class="item-title">${escapeHtml(item.title)}</div>
                        <div class="item-subtitle">${escapeHtml(item.description || 'No description')}</div>
                        <div class="item-meta">
                            <span class="meta-tag">User: ${item.user_id || 'N/A'}</span>
                            <span class="meta-tag ${item.completed ? 'completed' : 'pending'}">
                                ${item.completed ? 'Completed' : 'Pending'}
                            </span>
                        </div>
                    </div>
                    <div class="item-actions">
                        <button class="btn btn-edit" onclick="editTask(${item.id}, '${escapeHtml(item.title)}', '${escapeHtml(item.description || '')}', ${item.user_id || 'null'}, ${item.completed})">Edit</button>
                        <button class="btn btn-delete" onclick="deleteItem('task', ${item.id})">Delete</button>
                    </div>
                </div>
            `;
        case 'product':
            return `
                <div class="item" data-id="${item.id}">
                    <div class="item-content">
                        <div class="item-title">${escapeHtml(item.name)}</div>
                        <div class="item-subtitle">${escapeHtml(item.description || 'No description')}</div>
                        <div class="item-meta">
                            <span class="meta-tag">$${item.price || 0}</span>
                            <span class="meta-tag">Stock: ${item.stock || 0}</span>
                        </div>
                    </div>
                    <div class="item-actions">
                        <button class="btn btn-edit" onclick="editProduct(${item.id}, '${escapeHtml(item.name)}', '${escapeHtml(item.description || '')}', ${item.price || 0}, ${item.stock || 0})">Edit</button>
                        <button class="btn btn-delete" onclick="deleteItem('product', ${item.id})">Delete</button>
                    </div>
                </div>
            `;
    }
}

function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Form handling
function resetForm(type) {
    document.getElementById(`${type}-form`).reset();
    document.getElementById(`${type}-id`).value = '';
}

// Edit functions
function editUser(id, name, email) {
    document.getElementById('user-id').value = id;
    document.getElementById('user-name').value = name;
    document.getElementById('user-email').value = email;
    document.getElementById('user-name').focus();
}

function editTask(id, title, description, userId, completed) {
    document.getElementById('task-id').value = id;
    document.getElementById('task-title').value = title;
    document.getElementById('task-description').value = description;
    document.getElementById('task-user').value = userId || '';
    document.getElementById('task-completed').checked = completed;
    document.getElementById('task-title').focus();
}

function editProduct(id, name, description, price, stock) {
    document.getElementById('product-id').value = id;
    document.getElementById('product-name').value = name;
    document.getElementById('product-description').value = description;
    document.getElementById('product-price').value = price;
    document.getElementById('product-stock').value = stock;
    document.getElementById('product-name').focus();
}

// Delete function
async function deleteItem(type, id) {
    if (!confirm(`Are you sure you want to delete this ${type}?`)) return;

    try {
        await apiCall(`/${type}s/${id}`, 'DELETE');
        showToast(`${type.charAt(0).toUpperCase() + type.slice(1)} deleted successfully`);
        loadData(type);
    } catch (error) {
        showToast(`Failed to delete ${type}: ${error.message}`, 'error');
    }
}

// Form submissions
document.getElementById('user-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('user-id').value;
    const data = {
        name: document.getElementById('user-name').value,
        email: document.getElementById('user-email').value
    };

    try {
        if (id) {
            await apiCall(`/users/${id}`, 'PUT', data);
            showToast('User updated successfully');
        } else {
            await apiCall('/users', 'POST', data);
            showToast('User created successfully');
        }
        resetForm('user');
        loadData('users');
    } catch (error) {
        showToast(`Failed to save user: ${error.message}`, 'error');
    }
});

document.getElementById('task-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('task-id').value;
    const data = {
        title: document.getElementById('task-title').value,
        description: document.getElementById('task-description').value,
        user_id: parseInt(document.getElementById('task-user').value) || null,
        completed: document.getElementById('task-completed').checked
    };

    try {
        if (id) {
            await apiCall(`/tasks/${id}`, 'PUT', data);
            showToast('Task updated successfully');
        } else {
            await apiCall('/tasks', 'POST', data);
            showToast('Task created successfully');
        }
        resetForm('task');
        loadData('tasks');
    } catch (error) {
        showToast(`Failed to save task: ${error.message}`, 'error');
    }
});

document.getElementById('product-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('product-id').value;
    const data = {
        name: document.getElementById('product-name').value,
        description: document.getElementById('product-description').value,
        price: parseFloat(document.getElementById('product-price').value) || 0,
        stock: parseInt(document.getElementById('product-stock').value) || 0
    };

    try {
        if (id) {
            await apiCall(`/products/${id}`, 'PUT', data);
            showToast('Product updated successfully');
        } else {
            await apiCall('/products', 'POST', data);
            showToast('Product created successfully');
        }
        resetForm('product');
        loadData('products');
    } catch (error) {
        showToast(`Failed to save product: ${error.message}`, 'error');
    }
});

// Initial load
document.addEventListener('DOMContentLoaded', () => {
    loadData('users');
});
