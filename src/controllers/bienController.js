const { 
  getAllBiens, getBienById, createBien, updateBien, deleteBien,
  getStatsPrixParVille, getStatsParType, getBiensRecents, searchBiens
} = require('../models/bienModel');

const getBiens = async (req, res) => {
  try {
    const biens = await getAllBiens(req.query);
    res.json(biens);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const getBien = async (req, res) => {
  try {
    const bien = await getBienById(req.params.id);
    if (!bien) return res.status(404).json({ error: 'Bien introuvable' });
    res.json(bien);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const postBien = async (req, res) => {
  try {
    const bien = await createBien({ ...req.body, agent_id: req.user.id });
    res.status(201).json(bien);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const putBien = async (req, res) => {
  try {
    const bien = await updateBien(req.params.id, req.body);
    res.json(bien);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const removeBien = async (req, res) => {
  try {
    await deleteBien(req.params.id);
    res.json({ message: 'Bien supprimé' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};

// STATS
const statsPrixVille = async (req, res) => {
  try {
    const stats = await getStatsPrixParVille();
    res.json(stats);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const statsParType = async (req, res) => {
  try {
    const stats = await getStatsParType();
    res.json(stats);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const biensRecents = async (req, res) => {
  try {
    const biens = await getBiensRecents();
    res.json(biens);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

const search = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) return res.status(400).json({ error: 'Paramètre q requis' });
    const biens = await searchBiens(q);
    res.json(biens);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

module.exports = { getBiens, getBien, postBien, putBien, removeBien, statsPrixVille, statsParType, biensRecents, search };