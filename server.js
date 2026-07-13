const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bcrypt = require('bcrypt');
const nodemailer = require('nodemailer');

const app = express();
app.use(cors());
app.use(express.json());


const otpStore = {};


const mailUser = process.env.GMAIL_USER || '';
const mailPass = process.env.GMAIL_PASS || '';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: mailUser,
    pass: mailPass
  }
});


const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'woodworks'
});

db.connect(err => {
  if (err) {
    console.error("Database error:", err);
    return;
  }
  console.log("MySQL Connected");
});



app.post('/api/register', async (req, res) => {

  console.log("DATA RECEIVED:", req.body);

  const { fullName, email, password, secQuestion, secAnswer } = req.body;

  if (!fullName || !email || !password) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
   
    const hashedPassword = await bcrypt.hash(password, 10);

    const sql = `
      INSERT INTO users (name, email, password, sec_question, sec_answer)
      VALUES (?, ?, ?, ?, ?)
    `;

    db.query(sql, [fullName, email, hashedPassword, secQuestion, secAnswer], (err, result) => {
      if (err) {
        console.error(err);

        if (err.code === 'ER_DUP_ENTRY') {
          return res.status(400).json({ error: "Email already registered" });
        }

        return res.status(500).json({ error: "Server error" });
      }

      res.json({ 
        message: "Registered successfully",
        id: result.insertId
      });
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Hashing error" });
  }
});

app.post('/api/login', (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT * FROM users WHERE email = ?";

  db.query(sql, [email], async (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Server error" });
    }

    if (results.length === 0) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const user = results[0];

   
    const match = await bcrypt.compare(password, user.password);

    if (match) {
      res.json({ 
        message: "Login successful",
        user: {
          id: user.id,
          fullName: user.name,
          email: user.email
        }
      });
    } else {
      res.status(401).json({ error: "Invalid email or password" });
    }
  });
});

app.post('/api/order', (req, res) => {
  const {
    ref,
    product,
    customer,
    gcash,
    total,
    date
  } = req.body;

  const sql = `
    INSERT INTO orders 
    (ref, product_name, product_category, price, total,
     first_name, last_name, email, phone, address, notes,
     gcash_number, order_date)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    ref,
    product.name,
    product.cat,
    product.rawPrice,
    total,

    customer.fn,
    customer.ln,
    customer.em,
    customer.ph,
    customer.addr,
    customer.notes,

    gcash,
    date
  ];

  db.query(sql, values, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Database error" });
    }

    res.json({
      message: "Order saved successfully",
      orderId: result.insertId
    });
  });
});

app.get('/api/orders', (req, res) => {
  const { email } = req.query;

  if (!email) {
    return res.status(400).json({ error: "Email is required" });
  }

  const sql = "SELECT * FROM orders WHERE email = ? ORDER BY order_date DESC";

  db.query(sql, [email], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Server error" });
    }

    res.json({ orders: results });
  });
});

app.get('/', (req, res) => {
  res.send("Backend is running!");
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});

