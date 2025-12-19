const apiUrl = '/api/branches';
const form = document.getElementById('branchForm');
const tableBody = document.getElementById('branchTable');
let editingId = null;

// Load all branches
function loadBranches() {
  fetch(apiUrl)
    .then(res => res.json())
    .then(data => {
      tableBody.innerHTML = '';
      data.forEach(branch => {
        const row = document.createElement('tr');
        row.innerHTML = `
          <td>${branch.BranchID}</td>
          <td>${branch.BranchName}</td>
          <td>${branch.Location}</td>
          <td>
            <button onclick="editBranch(${branch.BranchID}, '${branch.BranchName}', '${branch.Location}')">Edit</button>
            <button onclick="deleteBranch(${branch.BranchID})">Delete</button>
          </td>
        `;
        tableBody.appendChild(row);
      });
    })
    .catch(err => console.error('Error loading branches:', err));
}

// Add or update a branch
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = {
    BranchName: document.getElementById('branchName').value,
    Location: document.getElementById('location').value
  };

  if (editingId) {
    // Update branch
    fetch(`${apiUrl}/${editingId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
      .then(() => {
        editingId = null;
        form.reset();
        loadBranches();
      })
      .catch(err => console.error('Error updating branch:', err));
  } else {
    // Add new branch
    fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
      .then(() => {
        form.reset();
        loadBranches();
      })
      .catch(err => console.error('Error adding branch:', err));
  }
});

// Edit branch
function editBranch(id, name, location) {
  editingId = id;
  document.getElementById('branchName').value = name;
  document.getElementById('location').value = location;
}

// Delete branch
function deleteBranch(id) {
  fetch(`${apiUrl}/${id}`, { method: 'DELETE' })
    .then(() => loadBranches())
    .catch(err => console.error('Error deleting branch:', err));
}

// Load branches on page start
loadBranches();
