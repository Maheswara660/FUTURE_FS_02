const express = require('express');
const router = express.Router();
const Lead = require('../models/Lead');
const { getDBState } = require('../config/db');
const { readStore, writeStore } = require('../utils/storage');
const { protect } = require('../middleware/auth');

// @route   GET /api/leads/stats
// @desc    Get aggregate lead statistics & metrics
// @access  Public
router.get('/stats', async (req, res, next) => {
  try {
    const dbState = getDBState();
    let leads = [];

    if (dbState.useFallbackStore) {
      const store = readStore();
      leads = store.leads || [];
    } else {
      leads = await Lead.find();
    }

    const totalLeads = leads.length;
    const newLeads = leads.filter(l => l.status === 'New').length;
    const contactedLeads = leads.filter(l => l.status === 'Contacted').length;
    const inDiscussionLeads = leads.filter(l => l.status === 'In Discussion').length;
    const convertedLeads = leads.filter(l => l.status === 'Converted').length;
    const lostLeads = leads.filter(l => l.status === 'Lost').length;

    const totalPipelineValue = leads.reduce((sum, l) => sum + (Number(l.value) || 0), 0);
    const convertedValue = leads
      .filter(l => l.status === 'Converted')
      .reduce((sum, l) => sum + (Number(l.value) || 0), 0);

    const conversionRate = totalLeads > 0 ? ((convertedLeads / totalLeads) * 100).toFixed(1) : '0.0';

    res.json({
      success: true,
      stats: {
        totalLeads,
        newLeads,
        contactedLeads,
        inDiscussionLeads,
        convertedLeads,
        lostLeads,
        totalPipelineValue,
        convertedValue,
        conversionRate
      }
    });
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/leads
// @desc    Get all leads with search, filter, and sorting
// @access  Public
router.get('/', async (req, res, next) => {
  try {
    const { search, status, source, sort } = req.query;
    const dbState = getDBState();

    if (dbState.useFallbackStore) {
      const store = readStore();
      let leads = [...(store.leads || [])];

      if (search) {
        const query = search.toLowerCase();
        leads = leads.filter(
          l =>
            l.name.toLowerCase().includes(query) ||
            l.email.toLowerCase().includes(query) ||
            (l.company && l.company.toLowerCase().includes(query)) ||
            (l.phone && l.phone.toLowerCase().includes(query))
        );
      }

      if (status && status !== 'All') {
        leads = leads.filter(l => l.status === status);
      }

      if (source && source !== 'All') {
        leads = leads.filter(l => l.source === source);
      }

      if (sort === 'value_desc') {
        leads.sort((a, b) => (b.value || 0) - (a.value || 0));
      } else if (sort === 'value_asc') {
        leads.sort((a, b) => (a.value || 0) - (b.value || 0));
      } else if (sort === 'name_asc') {
        leads.sort((a, b) => a.name.localeCompare(b.name));
      } else if (sort === 'oldest') {
        leads.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
      } else {
        // default: newest first
        leads.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      }

      return res.json({ success: true, count: leads.length, leads });
    } else {
      let filter = {};

      if (search) {
        filter.$or = [
          { name: { $regex: search, $options: 'i' } },
          { email: { $regex: search, $options: 'i' } },
          { company: { $regex: search, $options: 'i' } },
          { phone: { $regex: search, $options: 'i' } }
        ];
      }

      if (status && status !== 'All') {
        filter.status = status;
      }

      if (source && source !== 'All') {
        filter.source = source;
      }

      let sortOptions = { createdAt: -1 };
      if (sort === 'value_desc') sortOptions = { value: -1 };
      if (sort === 'value_asc') sortOptions = { value: 1 };
      if (sort === 'name_asc') sortOptions = { name: 1 };
      if (sort === 'oldest') sortOptions = { createdAt: 1 };

      const leads = await Lead.find(filter).sort(sortOptions);
      return res.json({ success: true, count: leads.length, leads });
    }
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/leads/:id
// @desc    Get single lead details
// @access  Public
router.get('/:id', async (req, res, next) => {
  try {
    const dbState = getDBState();

    if (dbState.useFallbackStore) {
      const store = readStore();
      const lead = store.leads.find(l => l._id === req.params.id);
      if (!lead) {
        return res.status(404).json({ success: false, message: 'Lead not found' });
      }
      return res.json({ success: true, lead });
    } else {
      const lead = await Lead.findById(req.params.id);
      if (!lead) {
        return res.status(404).json({ success: false, message: 'Lead not found' });
      }
      return res.json({ success: true, lead });
    }
  } catch (error) {
    next(error);
  }
});

// @route   POST /api/leads
// @desc    Create new lead
// @access  Private / Protected
router.post('/', protect, async (req, res, next) => {
  try {
    const { name, email, phone, company, source, status, value } = req.body;

    if (!name || !email) {
      return res.status(400).json({ success: false, message: 'Name and email are required' });
    }

    const dbState = getDBState();

    if (dbState.useFallbackStore) {
      const store = readStore();

      const newLead = {
        _id: 'lead_' + Date.now(),
        name,
        email,
        phone: phone || '',
        company: company || '',
        source: source || 'Website',
        status: status || 'New',
        value: Number(value) || 0,
        notes: [],
        createdBy: req.user.id,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      store.leads.unshift(newLead);
      writeStore(store);

      return res.status(201).json({ success: true, lead: newLead });
    } else {
      const lead = await Lead.create({
        name,
        email,
        phone,
        company,
        source,
        status,
        value: Number(value) || 0,
        createdBy: req.user._id,
        notes: []
      });

      return res.status(201).json({ success: true, lead });
    }
  } catch (error) {
    next(error);
  }
});

// @route   PUT /api/leads/:id
// @desc    Update full lead info
// @access  Private / Protected
router.put('/:id', protect, async (req, res, next) => {
  try {
    const { name, email, phone, company, source, status, value } = req.body;
    const dbState = getDBState();

    if (dbState.useFallbackStore) {
      const store = readStore();
      const index = store.leads.findIndex(l => l._id === req.params.id);

      if (index === -1) {
        return res.status(404).json({ success: false, message: 'Lead not found' });
      }

      store.leads[index] = {
        ...store.leads[index],
        name: name !== undefined ? name : store.leads[index].name,
        email: email !== undefined ? email : store.leads[index].email,
        phone: phone !== undefined ? phone : store.leads[index].phone,
        company: company !== undefined ? company : store.leads[index].company,
        source: source !== undefined ? source : store.leads[index].source,
        status: status !== undefined ? status : store.leads[index].status,
        value: value !== undefined ? Number(value) : store.leads[index].value,
        updatedAt: new Date().toISOString()
      };

      writeStore(store);
      return res.json({ success: true, lead: store.leads[index] });
    } else {
      let lead = await Lead.findById(req.params.id);
      if (!lead) {
        return res.status(404).json({ success: false, message: 'Lead not found' });
      }

      lead.name = name !== undefined ? name : lead.name;
      lead.email = email !== undefined ? email : lead.email;
      lead.phone = phone !== undefined ? phone : lead.phone;
      lead.company = company !== undefined ? company : lead.company;
      lead.source = source !== undefined ? source : lead.source;
      lead.status = status !== undefined ? status : lead.status;
      lead.value = value !== undefined ? Number(value) : lead.value;

      await lead.save();
      return res.json({ success: true, lead });
    }
  } catch (error) {
    next(error);
  }
});

// @route   PATCH /api/leads/:id/status
// @desc    Update lead status (New / Contacted / In Discussion / Converted / Lost)
// @access  Private / Protected
router.patch('/:id/status', protect, async (req, res, next) => {
  try {
    const { status } = req.body;
    const validStatuses = ['New', 'Contacted', 'In Discussion', 'Converted', 'Lost'];

    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: `Invalid status. Must be one of: ${validStatuses.join(', ')}` });
    }

    const dbState = getDBState();

    if (dbState.useFallbackStore) {
      const store = readStore();
      const lead = store.leads.find(l => l._id === req.params.id);

      if (!lead) {
        return res.status(404).json({ success: false, message: 'Lead not found' });
      }

      lead.status = status;
      lead.updatedAt = new Date().toISOString();

      // System note for status audit
      lead.notes.push({
        _id: 'note_' + Date.now(),
        text: `Status updated to "${status}"`,
        type: 'General',
        createdByName: req.user ? req.user.name : 'System',
        createdAt: new Date().toISOString(),
        followUpDate: null
      });

      writeStore(store);
      return res.json({ success: true, lead });
    } else {
      const lead = await Lead.findById(req.params.id);
      if (!lead) {
        return res.status(404).json({ success: false, message: 'Lead not found' });
      }

      lead.status = status;
      lead.notes.push({
        text: `Status updated to "${status}"`,
        type: 'General',
        createdByName: req.user ? req.user.name : 'System',
        createdBy: req.user ? req.user._id : null
      });

      await lead.save();
      return res.json({ success: true, lead });
    }
  } catch (error) {
    next(error);
  }
});

// @route   DELETE /api/leads/:id
// @desc    Delete lead
// @access  Private / Protected
router.delete('/:id', protect, async (req, res, next) => {
  try {
    const dbState = getDBState();

    if (dbState.useFallbackStore) {
      const store = readStore();
      const index = store.leads.findIndex(l => l._id === req.params.id);

      if (index === -1) {
        return res.status(404).json({ success: false, message: 'Lead not found' });
      }

      const deleted = store.leads.splice(index, 1)[0];
      writeStore(store);
      return res.json({ success: true, message: 'Lead deleted successfully', lead: deleted });
    } else {
      const lead = await Lead.findById(req.params.id);
      if (!lead) {
        return res.status(404).json({ success: false, message: 'Lead not found' });
      }

      await lead.deleteOne();
      return res.json({ success: true, message: 'Lead deleted successfully' });
    }
  } catch (error) {
    next(error);
  }
});

module.exports = router;
