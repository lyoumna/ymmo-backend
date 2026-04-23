const pool = require('../config/db');

// GET tous les biens avec filtres
const getAllBiens = async (filters = {}) => {
  let query = 'SELECT * FROM biens WHERE 1=1';
  const values = [];
  let i = 1;

  if (filters.ville) { query += ` AND ville ILIKE $${i++}`; values.push(`%${filters.ville}%`); }
  if (filters.type)  { query += ` AND type = $${i++}`;       values.push(filters.type); }
  if (filters.prix_max) { query += ` AND prix <= $${i++}`;   values.push(filters.prix_max); }
  if (filters.prix_min) { query += ` AND prix >= $${i++}`;   values.push(filters.prix_min); }
  if (filters.statut) { query += ` AND statut = $${i++}`;    values.push(filters.statut); }

  query += ' ORDER BY created_at DESC';
  const result = await pool.query(query, values);
  return result.rows;
};

// GET un bien par ID
const getBienById = async (id) => {
  const result = await pool.query('SELECT * FROM biens WHERE id = $1', [id]);
  return result.rows[0];
};

// CREATE bien
const createBien = async (data) => {
  const { titre, description, type, prix, superficie, ville, adresse, agence_id, agent_id } = data;
  const result = await pool.query(
    `INSERT INTO biens (titre, description, type, prix, superficie, ville, adresse, agence_id, agent_id)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
    [titre, description, type, prix, superficie, ville, adresse, agence_id, agent_id]
  );
  return result.rows[0];
};

// UPDATE bien
const updateBien = async (id, data) => {
  const { titre, prix, statut } = data;
  const result = await pool.query(
    'UPDATE biens SET titre=$1, prix=$2, statut=$3 WHERE id=$4 RETURNING *',
    [titre, prix, statut, id]
  );
  return result.rows[0];
};

// DELETE bien
const deleteBien = async (id) => {
  await pool.query('DELETE FROM biens WHERE id = $1', [id]);
};

// STATS - prix moyen par ville
const getStatsPrixParVille = async () => {
  const result = await pool.query(`
    SELECT ville, 
           ROUND(AVG(prix)::numeric, 2) AS prix_moyen,
           COUNT(*) AS nombre_biens,
           MIN(prix) AS prix_min,
           MAX(prix) AS prix_max
    FROM biens
    GROUP BY ville
    ORDER BY prix_moyen DESC
  `);
  return result.rows;
};

// STATS - biens les plus demandés par type
const getStatsParType = async () => {
  const result = await pool.query(`
    SELECT type,
           COUNT(*) AS nombre,
           ROUND(AVG(prix)::numeric, 2) AS prix_moyen
    FROM biens
    GROUP BY type
    ORDER BY nombre DESC
  `);
  return result.rows;
};

// STATS - biens récemment ajoutés (30 derniers jours)
const getBiensRecents = async () => {
  const result = await pool.query(`
    SELECT * FROM biens
    WHERE created_at >= NOW() - INTERVAL '30 days'
    ORDER BY created_at DESC
  `);
  return result.rows;
};

// RECHERCHE AVANCÉE full-text
const searchBiens = async (keyword) => {
  const result = await pool.query(`
    SELECT * FROM biens
    WHERE titre ILIKE $1 OR description ILIKE $1 OR ville ILIKE $1
    ORDER BY created_at DESC
  `, [`%${keyword}%`]);
  return result.rows;
};

module.exports = { 
  getAllBiens, getBienById, createBien, updateBien, deleteBien,
  getStatsPrixParVille, getStatsParType, getBiensRecents, searchBiens
};