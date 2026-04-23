const pool = require('../config/db');

const getAllBiens = async (filters = {}) => {
  let query = 'SELECT * FROM biens WHERE 1=1';
  const values = [];
  let i = 1;

  if (filters.ville) { query += ` AND ville ILIKE $${i++}`; values.push(`%${filters.ville}%`); }
  if (filters.type)  { query += ` AND type = $${i++}`;       values.push(filters.type); }
  if (filters.prix_max) { query += ` AND prix <= $${i++}`;   values.push(filters.prix_max); }

  query += ' ORDER BY created_at DESC';
  const result = await pool.query(query, values);
  return result.rows;
};

const getBienById = async (id) => {
  const result = await pool.query('SELECT * FROM biens WHERE id = $1', [id]);
  return result.rows[0];
};

const createBien = async (data) => {
  const { titre, description, type, prix, superficie, ville, adresse, agence_id, agent_id } = data;
  const result = await pool.query(
    `INSERT INTO biens (titre, description, type, prix, superficie, ville, adresse, agence_id, agent_id)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
    [titre, description, type, prix, superficie, ville, adresse, agence_id, agent_id]
  );
  return result.rows[0];
};

const updateBien = async (id, data) => {
  const { titre, prix, statut } = data;
  const result = await pool.query(
    'UPDATE biens SET titre=$1, prix=$2, statut=$3 WHERE id=$4 RETURNING *',
    [titre, prix, statut, id]
  );
  return result.rows[0];
};

const deleteBien = async (id) => {
  await pool.query('DELETE FROM biens WHERE id = $1', [id]);
};

module.exports = { getAllBiens, getBienById, createBien, updateBien, deleteBien };