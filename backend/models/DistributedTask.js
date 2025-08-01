const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  firstName: String,
  phone: String,
  notes: String,
});

const distributedTaskSchema = new mongoose.Schema({
  agentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Agent',
    required: true,
  },
  tasks: [taskSchema],
}, { timestamps: true });

module.exports = mongoose.model('DistributedTask', distributedTaskSchema);
