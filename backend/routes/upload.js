const express = require('express');
const multer = require('multer');
const csv = require('csv-parser');
const fs = require('fs');
const path = require('path');

const Agent = require('../models/Agent');
const DistributedTask = require('../models/DistributedTask');

const router = express.Router();

const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
})

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['.csv', '.xlsx', '.xls'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (!allowedTypes.includes(ext)) {
      return cb(new Error('Only CSV, XLSX, and XLS files are allowed'), false);
    }
    cb(null, true);
  },
})

const parseFile = (filePath) => {
  const ext = path.extname(filePath).toLowerCase();
  return new Promise((resolve, reject) => {
    const data = [];

    if (ext === '.csv') {
      fs.createReadStream(filePath)
        .pipe(csv())
        .on('data', (row) => data.push(row))
        .on('end', () => resolve(data))
        .on('error', reject);
    } else {
      const workbook = xlsx.readFile(filePath);
      const sheetName = workbook.SheetNames[0];
      const jsonData = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]);
      resolve(jsonData);
    }
  });
};

router.post('/upload-tasks', upload.single('file'), async (req, res) => {
  try {
    const agents = await Agent.find();
    if (agents.length < 5) {
      return res.status(400).json({ error: 'At least 5 agents are required to distribute tasks.' });
    }

    const filePath = req.file.path;
    const allTasks = await parseFile(filePath);

    const validTasks = allTasks.filter(row =>
      row.FirstName && row.Phone && row.Notes
    );

    if (validTasks.length === 0) {
      return res.status(400).json({ error: 'No valid rows found in the file' });
    }

    const distributed = [[], [], [], [], []];
    validTasks.forEach((task, index) => {
      const agentIndex = index % 5;
      distributed[agentIndex].push({
        firstName: task.FirstName,
        phone: String(task.Phone),
        notes: task.Notes,
      });
    });

    await DistributedTask.deleteMany();
    const savedTasks = await Promise.all(
      distributed.map((tasks, i) => {
        return new DistributedTask({
          agentId: agents[i]._id,
          tasks,
        }).save();
      })
    );

    res.status(200).json({ message: 'Tasks distributed successfully', data: savedTasks });
  } catch (err) {
    console.error('Upload error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/distributed-tasks', async (req, res) => {
  try {
    const tasks = await DistributedTask.find().populate('agentId', 'name email');
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch distributed tasks' });
  }
});


module.exports = router;