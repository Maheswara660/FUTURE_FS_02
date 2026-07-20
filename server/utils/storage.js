const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const DATA_DIR = path.join(__dirname, '../data');
const DATA_FILE = path.join(DATA_DIR, 'crm_store.json');

const initialLeads = [
  {
    _id: 'lead_1',
    name: 'Sarah Jenkins',
    email: 'sarah.jenkins@techpulse.io',
    phone: '+1 (555) 234-5678',
    company: 'TechPulse Solutions',
    source: 'Website',
    status: 'Converted',
    value: 12500,
    notes: [
      {
        _id: 'note_101',
        text: 'Initial inquiry regarding enterprise cloud migration package.',
        type: 'Email',
        createdByName: 'Admin',
        createdAt: new Date('2026-06-10T10:30:00Z').toISOString(),
        followUpDate: null
      },
      {
        _id: 'note_102',
        text: 'Demo call completed. Client requested proposal for 50 user licenses.',
        type: 'Call',
        createdByName: 'Admin',
        createdAt: new Date('2026-06-15T14:00:00Z').toISOString(),
        followUpDate: '2026-06-20'
      },
      {
        _id: 'note_103',
        text: 'Contract signed! Onboarding scheduled for next week.',
        type: 'Meeting',
        createdByName: 'Admin',
        createdAt: new Date('2026-06-25T11:15:00Z').toISOString(),
        followUpDate: null
      }
    ],
    createdAt: new Date('2026-06-08T09:00:00Z').toISOString(),
    updatedAt: new Date('2026-06-25T11:15:00Z').toISOString()
  },
  {
    _id: 'lead_2',
    name: 'David Miller',
    email: 'david@apexsystems.com',
    phone: '+1 (555) 876-5432',
    company: 'Apex Systems',
    source: 'Referral',
    status: 'In Discussion',
    value: 8400,
    notes: [
      {
        _id: 'note_201',
        text: 'Referred by Michael Scott. Interested in CRM integration module.',
        type: 'Call',
        createdByName: 'Admin',
        createdAt: new Date('2026-07-01T16:20:00Z').toISOString(),
        followUpDate: '2026-07-05'
      },
      {
        _id: 'note_202',
        text: 'Sent custom pricing sheet. Waiting for executive approval.',
        type: 'Email',
        createdByName: 'Admin',
        createdAt: new Date('2026-07-06T09:45:00Z').toISOString(),
        followUpDate: '2026-07-22'
      }
    ],
    createdAt: new Date('2026-07-01T15:00:00Z').toISOString(),
    updatedAt: new Date('2026-07-06T09:45:00Z').toISOString()
  },
  {
    _id: 'lead_3',
    name: 'Elena Rostova',
    email: 'elena@innovatelabs.co',
    phone: '+1 (555) 345-6789',
    company: 'Innovate Labs',
    source: 'Social Media',
    status: 'Contacted',
    value: 4500,
    notes: [
      {
        _id: 'note_301',
        text: 'Reached out via LinkedIn message regarding SaaS automation software.',
        type: 'Social',
        createdByName: 'Admin',
        createdAt: new Date('2026-07-12T11:00:00Z').toISOString(),
        followUpDate: '2026-07-21'
      }
    ],
    createdAt: new Date('2026-07-12T10:30:00Z').toISOString(),
    updatedAt: new Date('2026-07-12T11:00:00Z').toISOString()
  },
  {
    _id: 'lead_4',
    name: 'Marcus Vance',
    email: 'marcus.vance@vancecap.com',
    phone: '+1 (555) 901-2345',
    company: 'Vance Capital',
    source: 'Event',
    status: 'New',
    value: 15000,
    notes: [],
    createdAt: new Date('2026-07-18T14:20:00Z').toISOString(),
    updatedAt: new Date('2026-07-18T14:20:00Z').toISOString()
  },
  {
    _id: 'lead_5',
    name: 'Sophia Chen',
    email: 'sophia@nexusdesign.org',
    phone: '+1 (555) 456-7890',
    company: 'Nexus Design Group',
    source: 'Cold Email',
    status: 'Lost',
    value: 3200,
    notes: [
      {
        _id: 'note_501',
        text: 'Client decided to postpone software acquisition until Q4.',
        type: 'Task',
        createdByName: 'Admin',
        createdAt: new Date('2026-07-05T13:00:00Z').toISOString(),
        followUpDate: '2026-10-01'
      }
    ],
    createdAt: new Date('2026-06-20T08:15:00Z').toISOString(),
    updatedAt: new Date('2026-07-05T13:00:00Z').toISOString()
  }
];

const getDefaultAdmin = () => {
  const salt = bcrypt.genSaltSync(10);
  return {
    _id: 'user_admin_default',
    name: 'Admin User',
    email: 'admin@crm.com',
    password: bcrypt.hashSync('admin123', salt),
    role: 'admin',
    createdAt: new Date().toISOString()
  };
};

const ensureDataFileExists = () => {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  if (!fs.existsSync(DATA_FILE)) {
    const initialData = {
      users: [getDefaultAdmin()],
      leads: initialLeads
    };
    fs.writeFileSync(DATA_FILE, JSON.stringify(initialData, null, 2), 'utf8');
  }
};

const readStore = () => {
  ensureDataFileExists();
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error reading JSON store:', err);
    return { users: [getDefaultAdmin()], leads: initialLeads };
  }
};

const writeStore = (data) => {
  ensureDataFileExists();
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
};

module.exports = {
  readStore,
  writeStore,
  initialLeads,
  getDefaultAdmin
};
