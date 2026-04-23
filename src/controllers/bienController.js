const { getAllBiens, getBienById, createBien, updateBien, deleteBien } = require('../models/bienModel');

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

module.exports = { getBiens, getBien, postBien, putBien, removeBien };