const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Job = require('../models/Job');

// Create job
router.post('/', auth, async (req, res)=>{
  try{
    const { company, position, status, appliedOn, notes } = req.body;
    const job = new Job({ user: req.user.id, company, position, status, appliedOn, notes });
    await job.save();
    res.json(job);
  }catch(err){ console.error(err); res.status(500).send('Server error'); }
});

// Get all jobs for user
router.get('/', auth, async (req, res)=>{
  try{
    const jobs = await Job.find({ user: req.user.id }).sort({ appliedOn: -1 });
    res.json(jobs);
  }catch(err){ console.error(err); res.status(500).send('Server error'); }
});

// Update
router.put('/:id', auth, async (req, res)=>{
  try{
    const job = await Job.findById(req.params.id);
    if(!job) return res.status(404).json({ msg: 'Job not found' });
    if(job.user.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });
    Object.assign(job, req.body);
    await job.save();
    res.json(job);
  }catch(err){ console.error(err); res.status(500).send('Server error'); }
});

// Delete
router.delete('/:id', auth, async (req, res)=>{
  try{
    const job = await Job.findById(req.params.id);
    if(!job) return res.status(404).json({ msg: 'Job not found' });
    if(job.user.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });
    await job.remove();
    res.json({ msg: 'Job removed' });
  }catch(err){ console.error(err); res.status(500).send('Server error'); }
});

// Simple stats
router.get('/stats/summary', auth, async (req, res)=>{
  try{
    const agg = await Job.aggregate([
      { $match: { user: require('mongoose').Types.ObjectId(req.user.id) } },
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);
    res.json(agg);
  }catch(err){ console.error(err); res.status(500).send('Server error'); }
});

module.exports = router;
