// -----------------------------
// ✅ StayEZ Hotel Server (FINAL)
// -----------------------------

const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const cors = require("cors");

const db = require("./db"); // use the db.js connection

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use("/assets", express.static(__dirname + "/public/assets"));



// ---------------------
// GUESTS CRUD
// ---------------------
app.get("/api/guests", (req, res) => {
  db.query("SELECT * FROM guests", (err, result) => {
    if (err) res.status(500).send(err);
    else res.send(result);
  });
});

app.post("/api/guests", (req, res) => {
  const { Name, Email, Phone, Address } = req.body;
  db.query(
    "INSERT INTO guests (Name, Email, Phone, Address) VALUES (?, ?, ?, ?)",
    [Name, Email, Phone, Address],
    (err) => (err ? res.status(500).send(err) : res.send("✅ Guest added!"))
  );
});

app.put("/api/guests/:id", (req, res) => {
  const { id } = req.params;
  const { Name, Email, Phone, Address } = req.body;
  db.query(
    "UPDATE guests SET Name=?, Email=?, Phone=?, Address=? WHERE GuestID=?",
    [Name, Email, Phone, Address, id],
    (err) => (err ? res.status(500).send(err) : res.send("✅ Guest updated!"))
  );
});

app.delete("/api/guests/:id", (req, res) => {
  const { id } = req.params;
  db.query(
    "DELETE FROM guests WHERE GuestID=?",
    [id],
    (err) => (err ? res.status(500).send(err) : res.send("✅ Guest deleted!"))
  );
});

// ---------------------
// STAFF CRUD
// ---------------------
app.get("/api/staff", (req, res) => {
  db.query("SELECT * FROM staff", (err, result) => {
    if (err) res.status(500).send(err);
    else res.send(result);
  });
});

app.post("/api/staff", (req, res) => {
  const { name, role, phone, salary } = req.body;
  db.query(
    "INSERT INTO staff (name, role, phone, salary) VALUES (?, ?, ?, ?)",
    [name, role, phone, salary],
    (err) => (err ? res.status(500).send(err) : res.send("✅ Staff added!"))
  );
});

app.put("/api/staff/:id", (req, res) => {
  const { id } = req.params;
  const { name, role, phone, salary } = req.body;
  db.query(
    "UPDATE staff SET name=?, role=?, phone=?, salary=? WHERE staff_id=?",
    [name, role, phone, salary, id],
    (err) => (err ? res.status(500).send(err) : res.send("✅ Staff updated!"))
  );
});

app.delete("/api/staff/:id", (req, res) => {
  const { id } = req.params;
  db.query(
    "DELETE FROM staff WHERE staff_id=?",
    [id],
    (err) => (err ? res.status(500).send(err) : res.send("✅ Staff deleted!"))
  );
});

// ---------------------
// BRANCHES CRUD
// ---------------------
app.get("/api/branches", (req, res) => {
  db.query("SELECT * FROM branches", (err, result) => {
    if (err) res.status(500).send(err);
    else res.send(result);
  });
});

app.post("/api/branches", (req, res) => {
  const { BranchName, Location } = req.body;
  db.query(
    "INSERT INTO branches (BranchName, Location) VALUES (?, ?)",
    [BranchName, Location],
    (err) => (err ? res.status(500).send(err) : res.send("✅ Branch added!"))
  );
});

app.put("/api/branches/:id", (req, res) => {
  const { id } = req.params;
  const { BranchName, Location } = req.body;
  db.query(
    "UPDATE branches SET BranchName=?, Location=? WHERE BranchID=?",
    [BranchName, Location, id],
    (err) => (err ? res.status(500).send(err) : res.send("✅ Branch updated!"))
  );
});

app.delete("/api/branches/:id", (req, res) => {
  const { id } = req.params;
  db.query(
    "DELETE FROM branches WHERE BranchID=?",
    [id],
    (err) => (err ? res.status(500).send(err) : res.send("✅ Branch deleted!"))
  );
});

// ---------------------
// ROOMS CRUD
// ---------------------
app.get("/api/rooms", (req, res) => {
  db.query("SELECT * FROM rooms", (err, result) => {
    if (err) res.status(500).send(err);
    else res.send(result);
  });
});

app.post("/api/rooms", (req, res) => {
  const { RoomNumber, RoomType, Price, BranchID } = req.body;
  db.query(
    "INSERT INTO rooms (RoomNumber, RoomType, Price, BranchID) VALUES (?, ?, ?, ?)",
    [RoomNumber, RoomType, Price, BranchID],
    (err) => (err ? res.status(500).send(err) : res.send("✅ Room added!"))
  );
});

app.put("/api/rooms/:id", (req, res) => {
  const { id } = req.params;
  const { RoomNumber, RoomType, Price, BranchID } = req.body;
  db.query(
    "UPDATE rooms SET RoomNumber=?, RoomType=?, Price=?, BranchID=? WHERE RoomID=?",
    [RoomNumber, RoomType, Price, BranchID, id],
    (err) => (err ? res.status(500).send(err) : res.send("✅ Room updated!"))
  );
});

app.delete("/api/rooms/:id", (req, res) => {
  const { id } = req.params;
  db.query(
    "DELETE FROM rooms WHERE RoomID=?",
    [id],
    (err) => (err ? res.status(500).send(err) : res.send("✅ Room deleted!"))
  );
});

// ---------------------
// BOOKINGS CRUD
// ---------------------
app.get("/api/bookings", (req, res) => {
  db.query("SELECT * FROM bookings", (err, result) => {
    if (err) res.status(500).send(err);
    else res.send(result);
  });
});

app.post("/api/bookings", (req, res) => {
  const { GuestID, RoomID, CheckInDate, CheckOutDate, TotalAmount } = req.body;
  db.query(
    "INSERT INTO bookings (GuestID, RoomID, CheckInDate, CheckOutDate, TotalAmount) VALUES (?, ?, ?, ?, ?)",
    [GuestID, RoomID, CheckInDate, CheckOutDate, TotalAmount],
    (err) => (err ? res.status(500).send(err) : res.send("✅ Booking added!"))
  );
});

app.put("/api/bookings/:id", (req, res) => {
  const { id } = req.params;
  const { GuestID, RoomID, CheckInDate, CheckOutDate, TotalAmount } = req.body;
  db.query(
    "UPDATE bookings SET GuestID=?, RoomID=?, CheckInDate=?, CheckOutDate=?, TotalAmount=? WHERE BookingID=?",
    [GuestID, RoomID, CheckInDate, CheckOutDate, TotalAmount, id],
    (err) => (err ? res.status(500).send(err) : res.send("✅ Booking updated!"))
  );
});

app.delete("/api/bookings/:id", (req, res) => {
  const { id } = req.params;
  db.query(
    "DELETE FROM bookings WHERE BookingID=?",
    [id],
    (err) => (err ? res.status(500).send(err) : res.send("✅ Booking deleted!"))
  );
});

// ---------------------
// PAYMENTS CRUD
// ---------------------
app.get("/api/payments", (req, res) => {
  db.query("SELECT * FROM payments", (err, result) => {
    if (err) res.status(500).send(err);
    else res.send(result);
  });
});

app.post("/api/payments", (req, res) => {
  const { BookingID, PaymentDate, Amount, PaymentMethod } = req.body;
  db.query(
    "INSERT INTO payments (BookingID, PaymentDate, Amount, PaymentMethod) VALUES (?, ?, ?, ?)",
    [BookingID, PaymentDate, Amount, PaymentMethod],
    (err) => (err ? res.status(500).send(err) : res.send("✅ Payment added!"))
  );
});

app.put("/api/payments/:id", (req, res) => {
  const { id } = req.params;
  const { BookingID, PaymentDate, Amount, PaymentMethod } = req.body;
  db.query(
    "UPDATE payments SET BookingID=?, PaymentDate=?, Amount=?, PaymentMethod=? WHERE PaymentID=?",
    [BookingID, PaymentDate, Amount, PaymentMethod, id],
    (err) => (err ? res.status(500).send(err) : res.send("✅ Payment updated!"))
  );
});

app.delete("/api/payments/:id", (req, res) => {
  const { id } = req.params;
  db.query(
    "DELETE FROM payments WHERE PaymentID=?",
    [id],
    (err) => (err ? res.status(500).send(err) : res.send("✅ Payment deleted!"))
  );
});

// ---------------------
// Start Server
// ---------------------
app.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:3000");
});

// -----------------------------
// LOGIN ROUTE
// -----------------------------



app.post("/api/login", (req, res) => {
  const { username, password } = req.body;

  console.log("Login attempt:", username, password);

  // Debug: check body
  if (!username || !password) {
    console.log("Username or password missing in request body!");
    return res.status(400).json({ success: false, message: "Username and password required" });
  }

  const sql = "SELECT * FROM users WHERE username=? AND password=?";

  db.query(sql, [username, password], (err, result) => {
    if (err) {
      console.error("DB QUERY ERROR:", err);
      return res.status(500).json({ success: false, message: "Database error" });
    }

    console.log("Query result:", result);

    if (result.length > 0) {
      res.json({ success: true, role: result[0].role });
    } else {
      res.json({ success: false, message: "Invalid username or password" });
    }
  });
});
