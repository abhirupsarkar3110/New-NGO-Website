import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import pg from 'pg';

dotenv.config();

const { Pool } = pg;
const app = express();
const PORT = process.env.PORT || 5000;

const isLocalDb =
  process.env.DATABASE_URL?.includes('localhost') ||
  process.env.DATABASE_URL?.includes('127.0.0.1');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: isLocalDb ? false : { rejectUnauthorized: false }
});

app.use(cors());
app.use(express.json());

// Auto-create SQL tables on startup (zero demo donation rows inserted)
async function initDatabase() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS donations (
      id SERIAL PRIMARY KEY,
      full_name VARCHAR(150) NOT NULL,
      email VARCHAR(150) NOT NULL,
      phone VARCHAR(30) NOT NULL,
      pan VARCHAR(20),
      amount NUMERIC(10, 2) NOT NULL,
      frequency VARCHAR(30) NOT NULL DEFAULT 'One-Time',
      focus_area VARCHAR(100) NOT NULL DEFAULT 'General Welfare',
      payment_method VARCHAR(50) NOT NULL,
      utr_number VARCHAR(100) NOT NULL,
      status VARCHAR(20) NOT NULL DEFAULT 'Pending',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS projects (
      id SERIAL PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      location VARCHAR(150) NOT NULL,
      focus_area VARCHAR(100) NOT NULL,
      status VARCHAR(30) NOT NULL DEFAULT 'Completed',
      description TEXT NOT NULL,
      created_at DATE DEFAULT CURRENT_DATE
    );

    CREATE TABLE IF NOT EXISTS payment_settings (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      upi_id VARCHAR(120) NOT NULL,
      payee_name VARCHAR(150) NOT NULL,
      account_name VARCHAR(150) NOT NULL,
      account_number VARCHAR(60) NOT NULL,
      ifsc VARCHAR(30) NOT NULL,
      bank_name VARCHAR(120) NOT NULL,
      branch VARCHAR(120) NOT NULL,
      payment_portal_url TEXT
    );
  `);

  // Seed default SVF payment config row if empty
  await pool.query(`
    INSERT INTO payment_settings (
      id, upi_id, payee_name, account_name, account_number, ifsc, bank_name, branch, payment_portal_url
    )
    VALUES (
      1,
      'sampooranfoundation@sbi',
      'Sampooran-Vikash Foundation',
      'Sampooran-Vikash Foundation',
      '000000000000',
      'SBIN0000000',
      'State Bank of India',
      'Patna, Bihar',
      'https://pages.razorpay.com/sampooran-vikash-foundation'
    )
    ON CONFLICT (id) DO NOTHING;
  `);
}

// Format SQL row for React frontend
function formatDonation(row) {
  return {
    id: row.id,
    receiptCode: `DON-${1000 + row.id}`,
    date: new Date(row.created_at).toISOString().slice(0, 10),
    fullName: row.full_name,
    email: row.email,
    phone: row.phone,
    pan: row.pan || '',
    amount: Number(row.amount),
    frequency: row.frequency,
    focusArea: row.focus_area,
    paymentMethod: row.payment_method,
    utrNumber: row.utr_number,
    status: row.status
  };
}

// Middleware to protect admin-only routes
function requireAdmin(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.replace('Bearer ', '');
  if (token !== process.env.ADMIN_TOKEN) {
    return res.status(401).json({ error: 'Unauthorized admin access' });
  }
  next();
}

// ================= AUTH ROUTE =================
app.post('/api/admin/login', (req, res) => {
  const { email, password } = req.body;
  if (
    email?.trim().toLowerCase() === process.env.ADMIN_EMAIL.toLowerCase() &&
    password === process.env.ADMIN_PASSWORD
  ) {
    return res.json({ token: process.env.ADMIN_TOKEN });
  }
  return res.status(401).json({ error: 'Invalid administrator email or password.' });
});

// ================= DONATIONS ROUTES =================
// Public: Insert new donation into SQL table when donor submits /donate
app.post('/api/donations', async (req, res) => {
  try {
    const {
      fullName,
      email,
      phone,
      pan,
      amount,
      frequency,
      focusArea,
      paymentMethod,
      utrNumber,
      status
    } = req.body;

    if (!fullName || !email || !phone || !amount || !utrNumber) {
      return res.status(400).json({ error: 'Missing required donation fields.' });
    }

    const result = await pool.query(
      `INSERT INTO donations
        (full_name, email, phone, pan, amount, frequency, focus_area, payment_method, utr_number, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
       RETURNING *`,
      [
        fullName.trim(),
        email.trim(),
        phone.trim(),
        pan ? pan.trim().toUpperCase() : null,
        Number(amount),
        frequency || 'One-Time',
        focusArea || 'General Welfare',
        paymentMethod || 'UPI',
        utrNumber.trim(),
        status === 'Verified' ? 'Verified' : 'Pending'
      ]
    );

    res.status(201).json(formatDonation(result.rows[0]));
  } catch (err) {
    console.error('Error inserting donation:', err);
    res.status(500).json({ error: 'Failed to save donation to database.' });
  }
});

// Admin: Fetch all donations from SQL table
app.get('/api/donations', requireAdmin, async (_req, res) => {
  try {
    const result = await pool.query('SELECT * FROM donations ORDER BY id DESC');
    res.json(result.rows.map(formatDonation));
  } catch (err) {
    console.error('Error fetching donations:', err);
    res.status(500).json({ error: 'Failed to load donations.' });
  }
});

// Admin: Verify or Reject a donation UTR
app.patch('/api/donations/:id/status', requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const result = await pool.query(
      'UPDATE donations SET status = $1 WHERE id = $2 RETURNING *',
      [status, id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Donation record not found.' });
    }
    res.json(formatDonation(result.rows[0]));
  } catch (err) {
    res.status(500).json({ error: 'Failed to update donation status.' });
  }
});

// Admin: Delete a donation row
app.delete('/api/donations/:id', requireAdmin, async (req, res) => {
  try {
    await pool.query('DELETE FROM donations WHERE id = $1', [req.params.id]);
    res.json({ deleted: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete donation.' });
  }
});

// ================= PROJECTS ROUTES =================
app.get('/api/projects', async (_req, res) => {
  try {
    const result = await pool.query('SELECT * FROM projects ORDER BY id DESC');
    res.json(
      result.rows.map((r) => ({
        id: r.id,
        title: r.title,
        location: r.location,
        focusArea: r.focus_area,
        status: r.status,
        description: r.description,
        date: new Date(r.created_at).toISOString().slice(0, 10)
      }))
    );
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch projects.' });
  }
});

app.post('/api/projects', requireAdmin, async (req, res) => {
  try {
    const { title, location, focusArea, status, description } = req.body;
    const result = await pool.query(
      `INSERT INTO projects (title, location, focus_area, status, description)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [title, location, focusArea, status || 'Completed', description]
    );
    const r = result.rows[0];
    res.status(201).json({
      id: r.id,
      title: r.title,
      location: r.location,
      focusArea: r.focus_area,
      status: r.status,
      description: r.description,
      date: new Date(r.created_at).toISOString().slice(0, 10)
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to add project.' });
  }
});

app.patch('/api/projects/:id/toggle', requireAdmin, async (req, res) => {
  try {
    const result = await pool.query(
      `UPDATE projects
       SET status = CASE WHEN status = 'Completed' THEN 'Ongoing' ELSE 'Completed' END
       WHERE id = $1 RETURNING *`,
      [req.params.id]
    );
    const r = result.rows[0];
    res.json({
      id: r.id,
      title: r.title,
      location: r.location,
      focusArea: r.focus_area,
      status: r.status,
      description: r.description,
      date: new Date(r.created_at).toISOString().slice(0, 10)
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to toggle project status.' });
  }
});

app.delete('/api/projects/:id', requireAdmin, async (req, res) => {
  try {
    await pool.query('DELETE FROM projects WHERE id = $1', [req.params.id]);
    res.json({ deleted: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete project.' });
  }
});

// ================= PAYMENT SETTINGS ROUTES =================
app.get('/api/payment-config', async (_req, res) => {
  try {
    const result = await pool.query('SELECT * FROM payment_settings WHERE id = 1');
    const r = result.rows[0];
    res.json({
      upiId: r.upi_id,
      payeeName: r.payee_name,
      accountName: r.account_name,
      accountNumber: r.account_number,
      ifsc: r.ifsc,
      bankName: r.bank_name,
      branch: r.branch,
      paymentPortalUrl: r.payment_portal_url
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to load payment settings.' });
  }
});

app.put('/api/payment-config', requireAdmin, async (req, res) => {
  try {
    const {
      upiId,
      payeeName,
      accountName,
      accountNumber,
      ifsc,
      bankName,
      branch,
      paymentPortalUrl
    } = req.body;

    const result = await pool.query(
      `UPDATE payment_settings
       SET upi_id = $1, payee_name = $2, account_name = $3, account_number = $4,
           ifsc = $5, bank_name = $6, branch = $7, payment_portal_url = $8
       WHERE id = 1 RETURNING *`,
      [upiId, payeeName, accountName, accountNumber, ifsc, bankName, branch, paymentPortalUrl]
    );
    const r = result.rows[0];
    res.json({
      upiId: r.upi_id,
      payeeName: r.payee_name,
      accountName: r.account_name,
      accountNumber: r.account_number,
      ifsc: r.ifsc,
      bankName: r.bank_name,
      branch: r.branch,
      paymentPortalUrl: r.payment_portal_url
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to save payment settings.' });
  }
});

initDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`SVF Backend API running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Database initialization failed:', err);
    process.exit(1);
  });