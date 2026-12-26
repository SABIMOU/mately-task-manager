const mongoose = require('mongoose');

const STATUTS = ['todo', 'in_progress', 'done'];

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 200 },
  status: { type: String, enum: STATUTS, default: 'todo' },
  createdAt: { type: Date, default: Date.now },
});

// Même ordre que la liste : l'identifiant départage deux tâches créées à la même milliseconde.
taskSchema.index({ createdAt: 1, _id: 1 });

module.exports = mongoose.model('Task', taskSchema);
module.exports.STATUTS = STATUTS;
