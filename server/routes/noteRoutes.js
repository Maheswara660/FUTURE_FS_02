const express = require('express');
const router = express.Router({ mergeParams: true });
const Lead = require('../models/Lead');
const { getDBState } = require('../config/db');
const { readStore, writeStore } = require('../utils/storage');
const { protect } = require('../middleware/auth');

// @route   POST /api/leads/:id/notes
// @desc    Add a note / follow-up entry to a lead
// @access  Private / Protected
router.post('/', protect, async (req, res, next) => {
  try {
    const { text, type, followUpDate } = req.body;

    if (!text || text.trim() === '') {
      return res.status(400).json({ success: false, message: 'Note text cannot be empty' });
    }

    const dbState = getDBState();

    if (dbState.useFallbackStore) {
      const store = readStore();
      const lead = store.leads.find(l => l._id === req.params.id);

      if (!lead) {
        return res.status(404).json({ success: false, message: 'Lead not found' });
      }

      const newNote = {
        _id: 'note_' + Date.now(),
        text: text.trim(),
        type: type || 'General',
        createdByName: req.user ? req.user.name : 'Admin',
        createdAt: new Date().toISOString(),
        followUpDate: followUpDate || null
      };

      if (!lead.notes) lead.notes = [];
      lead.notes.unshift(newNote);
      lead.updatedAt = new Date().toISOString();

      writeStore(store);
      return res.status(201).json({ success: true, note: newNote, lead });
    } else {
      const lead = await Lead.findById(req.params.id);
      if (!lead) {
        return res.status(404).json({ success: false, message: 'Lead not found' });
      }

      const newNote = {
        text: text.trim(),
        type: type || 'General',
        createdByName: req.user ? req.user.name : 'Admin',
        createdBy: req.user ? req.user._id : null,
        followUpDate: followUpDate || null
      };

      lead.notes.unshift(newNote);
      await lead.save();

      return res.status(201).json({ success: true, note: lead.notes[0], lead });
    }
  } catch (error) {
    next(error);
  }
});

// @route   DELETE /api/leads/:id/notes/:noteId
// @desc    Delete a note from a lead
// @access  Private / Protected
router.delete('/:noteId', protect, async (req, res, next) => {
  try {
    const { id, noteId } = req.params;
    const dbState = getDBState();

    if (dbState.useFallbackStore) {
      const store = readStore();
      const lead = store.leads.find(l => l._id === id);

      if (!lead) {
        return res.status(404).json({ success: false, message: 'Lead not found' });
      }

      const noteIndex = lead.notes.findIndex(n => n._id === noteId);
      if (noteIndex === -1) {
        return res.status(404).json({ success: false, message: 'Note not found' });
      }

      lead.notes.splice(noteIndex, 1);
      lead.updatedAt = new Date().toISOString();

      writeStore(store);
      return res.json({ success: true, message: 'Note deleted', lead });
    } else {
      const lead = await Lead.findById(id);
      if (!lead) {
        return res.status(404).json({ success: false, message: 'Lead not found' });
      }

      lead.notes = lead.notes.filter(n => n._id.toString() !== noteId);
      await lead.save();

      return res.json({ success: true, message: 'Note deleted', lead });
    }
  } catch (error) {
    next(error);
  }
});

module.exports = router;
