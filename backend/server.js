const express = require('express');
const { Pool } = require('pg');

const app = express();
const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

// Each visit saves a row, so you can check that data survives a restart
app.get('/api/visits', async (req, res) => {
  try {
    await pool.query('CREATE TABLE IF NOT EXISTS visits (id SERIAL PRIMARY KEY, at TIMESTAMPTZ DEFAULT now())');
    await pool.query('INSERT INTO visits DEFAULT VALUES');
    const { rows } = await pool.query('SELECT count(*) FROM visits');
    res.send(`Visits: ${rows[0].count}\n`);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Database error\n');
  }
});

app.listen(3000, '0.0.0.0', () => console.log('Listening on port 3000'));
