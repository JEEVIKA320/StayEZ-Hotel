const apiUrl = 'http://localhost:3000/api/guests';
const form = document.getElementById('guestForm');
const tableBody = document.getElementById('guestTable');
let editingId = null;

function loadGuests() {
  fetch(apiUrl)
    .then(res => res.json())
    .then(data => {
      tableBody.innerHTML = '';
      data.forEach(guest => {
        const row = document.createElement('tr');
        row.innerHTML = `
          <td>${guest.GuestID}</td>
          <td>${guest.Name}</td>
          <td>${guest.Email}</td>
          <td>${guest.Phone}</td>
          <td>${guest.Address}</td>
          <td>
            <button onclick="editGuest(${guest.GuestID}, '${guest.Name}', '${guest.Email}', '${guest.Phone}', '${guest.Address}')">Edit</button>
            <button onclick="deleteGuest(${guest.GuestID})">Delete</button>
          </td>
        `;
        tableBody.appendChild(row);
      });
    });
}

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const guestData = {
    Name: document.getElementById('name').value,
    Email: document.getElementById('email').value,
    Phone: document.getElementById('phone').value,
    Address: document.getElementById('address').value
  };

  if (editingId) {
    // Update guest
    fetch(`${apiUrl}/${editingId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(guestData)
    })
      .then(res => res.json())
      .then(() => {
        editingId = null;
        form.reset();
        loadGuests();
      });
  } else {
    // Add guest
    fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(guestData)
    })
      .then(res => res.json())
      .then(() => {
        form.reset();
        loadGuests();
      });
  }
});

function editGuest(id, name, email, phone, address) {
  editingId = id;
  document.getElementById('name').value = name;
  document.getElementById('email').value = email;
  document.getElementById('phone').value = phone;
  document.getElementById('address').value = address;
}

function deleteGuest(id) {
  fetch(`${apiUrl}/${id}`, { method: 'DELETE' })
    .then(res => res.json())
    .then(() => loadGuests());
}

loadGuests();

// ------------------- SHOW/HIDE SECTIONS -------------------
function showSection(sectionId) {
  const sections = document.querySelectorAll('.section');
  sections.forEach(sec => sec.style.display = 'none');
  document.getElementById(sectionId).style.display = 'block';
}

// ------------------- STAFF -------------------
const staffTable = document.getElementById('staffTable');
const staffForm = document.getElementById('staffForm');

function fetchStaff() {
  fetch('/api/staff')
    .then(res => res.json())
    .then(data => {
      staffTable.innerHTML = '';
      data.forEach(staff => {
        staffTable.innerHTML += `
          <tr>
            <td>${staff.StaffID}</td>
            <td>${staff.Name}</td>
            <td>${staff.Role}</td>
            <td>
              <button onclick="editStaff(${staff.StaffID},'${staff.Name}','${staff.Role}')">Edit</button>
              <button onclick="deleteStaff(${staff.StaffID})">Delete</button>
            </td>
          </tr>`;
      });
    });
}

staffForm.addEventListener('submit', function(e){
  e.preventDefault();
  const id = document.getElementById('staffId').value;
  const name = document.getElementById('staffName').value;
  const role = document.getElementById('staffRole').value;
  const method = id ? 'PUT' : 'POST';
  const url = id ? `/api/staff/${id}` : '/api/staff';

  fetch(url, {
    method: method,
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify({ Name: name, Role: role })
  })
  .then(res => res.json())
  .then(() => {
    staffForm.reset();
    fetchStaff();
  });
});

function editStaff(id, name, role){
  document.getElementById('staffId').value = id;
  document.getElementById('staffName').value = name;
  document.getElementById('staffRole').value = role;
}

function deleteStaff(id){
  fetch(`/api/staff/${id}`, { method: 'DELETE' })
    .then(() => fetchStaff());
}

// ------------------- ROOMS -------------------
const roomTable = document.getElementById('roomTable');
const roomForm = document.getElementById('roomForm');

function fetchRooms() {
  fetch('/api/rooms')
    .then(res => res.json())
    .then(data => {
      roomTable.innerHTML = '';
      data.forEach(room => {
        roomTable.innerHTML += `
          <tr>
            <td>${room.RoomID}</td>
            <td>${room.Number}</td>
            <td>${room.Type}</td>
            <td>${room.Price}</td>
            <td>
              <button onclick="editRoom(${room.RoomID},'${room.Number}','${room.Type}',${room.Price})">Edit</button>
              <button onclick="deleteRoom(${room.RoomID})">Delete</button>
            </td>
          </tr>`;
      });
    });
}

roomForm.addEventListener('submit', function(e){
  e.preventDefault();
  const id = document.getElementById('roomId').value;
  const number = document.getElementById('roomNumber').value;
  const type = document.getElementById('roomType').value;
  const price = document.getElementById('roomPrice').value;
  const method = id ? 'PUT' : 'POST';
  const url = id ? `/api/rooms/${id}` : '/api/rooms';

  fetch(url, {
    method: method,
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify({ Number: number, Type: type, Price: price })
  })
  .then(res => res.json())
  .then(() => {
    roomForm.reset();
    fetchRooms();
  });
});

function editRoom(id, number, type, price){
  document.getElementById('roomId').value = id;
  document.getElementById('roomNumber').value = number;
  document.getElementById('roomType').value = type;
  document.getElementById('roomPrice').value = price;
}

function deleteRoom(id){
  fetch(`/api/rooms/${id}`, { method: 'DELETE' })
    .then(() => fetchRooms());
}

// ------------------- BOOKINGS -------------------
const bookingTable = document.getElementById('bookingTable');
const bookingForm = document.getElementById('bookingForm');

function fetchBookings() {
  fetch('/api/bookings')
    .then(res => res.json())
    .then(data => {
      bookingTable.innerHTML = '';
      data.forEach(b => {
        bookingTable.innerHTML += `
          <tr>
            <td>${b.BookingID}</td>
            <td>${b.GuestID}</td>
            <td>${b.RoomID}</td>
            <td>${b.Date}</td>
            <td>
              <button onclick="editBooking(${b.BookingID},${b.GuestID},${b.RoomID},'${b.Date}')">Edit</button>
              <button onclick="deleteBooking(${b.BookingID})">Delete</button>
            </td>
          </tr>`;
      });
    });
}

bookingForm.addEventListener('submit', function(e){
  e.preventDefault();
  const id = document.getElementById('bookingId').value;
  const guestId = document.getElementById('bookingGuestId').value;
  const roomId = document.getElementById('bookingRoomId').value;
  const date = document.getElementById('bookingDate').value;
  const method = id ? 'PUT' : 'POST';
  const url = id ? `/api/bookings/${id}` : '/api/bookings';

  fetch(url, {
    method: method,
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify({ GuestID: guestId, RoomID: roomId, Date: date })
  })
  .then(res => res.json())
  .then(() => {
    bookingForm.reset();
    fetchBookings();
  });
});

function editBooking(id, guestId, roomId, date){
  document.getElementById('bookingId').value = id;
  document.getElementById('bookingGuestId').value = guestId;
  document.getElementById('bookingRoomId').value = roomId;
  document.getElementById('bookingDate').value = date;
}

function deleteBooking(id){
  fetch(`/api/bookings/${id}`, { method: 'DELETE' })
    .then(() => fetchBookings());
}

// ------------------- PAYMENTS -------------------
const paymentTable = document.getElementById('paymentTable');
const paymentForm = document.getElementById('paymentForm');

function fetchPayments() {
  fetch('/api/payments')
    .then(res => res.json())
    .then(data => {
      paymentTable.innerHTML = '';
      data.forEach(p => {
        paymentTable.innerHTML += `
          <tr>
            <td>${p.PaymentID}</td>
            <td>${p.BookingID}</td>
            <td>${p.Amount}</td>
            <td>
              <button onclick="editPayment(${p.PaymentID},${p.BookingID},${p.Amount})">Edit</button>
              <button onclick="deletePayment(${p.PaymentID})">Delete</button>
            </td>
          </tr>`;
      });
    });
}

paymentForm.addEventListener('submit', function(e){
  e.preventDefault();
  const id = document.getElementById('paymentId').value;
  const bookingId = document.getElementById('paymentBookingId').value;
  const amount = document.getElementById('paymentAmount').value;
  const method = id ? 'PUT' : 'POST';
  const url = id ? `/api/payments/${id}` : '/api/payments';

  fetch(url, {
    method: method,
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify({ BookingID: bookingId, Amount: amount })
  })
  .then(res => res.json())
  .then(() => {
    paymentForm.reset();
    fetchPayments();
  });
});

function editPayment(id, bookingId, amount){
  document.getElementById('paymentId').value = id;
  document.getElementById('paymentBookingId').value = bookingId;
  document.getElementById('paymentAmount').value = amount;
}

function deletePayment(id){
  fetch(`/api/payments/${id}`, { method: 'DELETE' })
    .then(() => fetchPayments());
}

// ------------------- INITIAL FETCH -------------------
window.onload = function() {
  fetchStaff();
  fetchRooms();
  fetchBookings();
  fetchPayments();
}
