const express = require('express');
const router = require('express').Router();
const Agent = require('../models/Agent')

router.post('/add', async (req, res) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const mobileRegex = /^\d{10}$/;
  const { name, email, mobile, countryCode, address, password } = req.body;

  if (!name || !email || !mobile || !countryCode || !address || !password) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  if(!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Invalid email format' });
  }

  if(!mobileRegex.test(mobile)) {
    return res.status(400).json({ error: 'Mobile number must be 10 digits' });
  }

  try {
    const existingAgent = await Agent.findOne({ email, mobile });
    if (existingAgent) {
      return res.status(409).json({ error: 'Agent with this email already exists' });
    }

    const agent = new Agent({ name, email, mobile, countryCode, address, password });
    await agent.save();

    return res.status(201).json({
      message: 'Agent registered successfully',
    })
  } catch (error) {
    console.error('Error registering agent:', error);
    return res.status(500).json({ error: 'Server error' });
  }
})

module.exports = router;