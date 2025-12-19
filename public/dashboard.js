const form = document.getElementById("guestForm");
const tbody = document.querySelector("#guestTable tbody");

// Fetch all guests
async function fetchGuests() {
  const res = await fetch("/api/guests");
  const data = await res.json();
  tbody.innerHTML = "";
  data.forEach(g => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${g.GuestID}</td>
      <td>${g.Name}</td>
      <td>${g.Email}</td>
      <td>${g.Phone}</td>
      <td>${g.Address}</td>
      <td>
        <button onclick="editGuest(${g.GuestID})">Edit</button>
        <button onclick="deleteGuest(${g.GuestID})">Delete</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

// Add or Edit guest
form.addEventListener("submit", async e => {
  e.preventDefault();
  const guest_id = document.getElementById("guest_id").value;
  const Name = document.getElementById("Name").value;
  const Email = document.getElementById("Email").value;
  const Phone = document.getElementById("Phone").value;
  const Address = document.getElementById("Address").value;

  const payload = { Name, Email, Phone, Address };
  if (guest_id) {
    await fetch(`/api/guests/${guest_id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
  } else {
    await fetch("/api/guests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
  }
  form.reset();
  fetchGuests();
});

// Edit guest
window.editGuest = async id => {
  const res = await fetch("/api/guests");
  const data = await res.json();
  const guest = data.find(g => g.GuestID === id);
  if (!guest) return;
  document.getElementById("guest_id").value = guest.GuestID;
  document.getElementById("Name").value = guest.Name;
  document.getElementById("Email").value = guest.Email;
  document.getElementById("Phone").value = guest.Phone;
  document.getElementById("Address").value = guest.Address;
};

// Delete guest
window.deleteGuest = async id => {
  if (!confirm("Are you sure to delete this guest?")) return;
  await fetch(`/api/guests/${id}`, { method: "DELETE" });
  fetchGuests();
};

// Load table on page load
fetchGuests();
