const express = require('express');
const router = express.Router();
const ScreenTime = require('../models/ScreenTime');
const auth = require('../middleware/auth');

// Add or update screen time for a specific date
router.post('/', auth, async (req, res) => {
  try {
    const { date, socialMedia, studyApps, youtube, gaming, other } = req.body;
    const totalMinutes = (socialMedia || 0) + (studyApps || 0) + (youtube || 0) + (gaming || 0) + (other || 0);

    const screenTime = await ScreenTime.findOneAndUpdate(
      { userId: req.user.id, date },
      {
        socialMedia: socialMedia || 0,
        studyApps: studyApps || 0,
        youtube: youtube || 0,
        gaming: gaming || 0,
        other: other || 0,
        totalMinutes
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    res.json({ message: 'Screen time saved!', screenTime });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error.' });
  }
});

// Get screen time for today
router.get('/today', auth, async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const screenTime = await ScreenTime.findOne({ userId: req.user.id, date: today });
    res.json(screenTime || { totalMinutes: 0, socialMedia: 0, studyApps: 0, youtube: 0, gaming: 0, other: 0 });
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

// Get screen time for last 7 days
router.get('/weekly', auth, async (req, res) => {
  try {
    const dates = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      dates.push(d.toISOString().split('T')[0]);
    }

    const records = await ScreenTime.find({
      userId: req.user.id,
      date: { $in: dates }
    }).sort({ date: 1 });

    // Fill in missing days with zeros
    const weeklyData = dates.map(date => {
      const record = records.find(r => r.date === date);
      return record || {
        date,
        totalMinutes: 0,
        socialMedia: 0,
        studyApps: 0,
        youtube: 0,
        gaming: 0,
        other: 0
      };
    });

    res.json(weeklyData);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

// Get wellbeing score
router.get('/score', auth, async (req, res) => {
  try {
    const dates = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      dates.push(d.toISOString().split('T')[0]);
    }

    const records = await ScreenTime.find({
      userId: req.user.id,
      date: { $in: dates }
    });

    let score = 100;
    if (records.length > 0) {
      const avgMinutes = records.reduce((sum, r) => sum + r.totalMinutes, 0) / records.length;
      // Score decreases as screen time increases beyond 120 min (2 hours)
      if (avgMinutes > 120) {
        score = Math.max(10, Math.round(100 - ((avgMinutes - 120) / 5)));
      }
      // Bonus for study app usage
      const studyRatio = records.reduce((sum, r) => sum + r.studyApps, 0) / records.reduce((sum, r) => sum + (r.totalMinutes || 1), 0);
      score = Math.min(100, Math.round(score + (studyRatio * 20)));
    }

    res.json({ score, totalDays: records.length });
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
});

module.exports = router;
