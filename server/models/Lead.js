const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema(
  {
    text: {
      type: String,
      required: [true, 'Note content cannot be empty'],
      trim: true
    },
    type: {
      type: String,
      enum: ['Call', 'Email', 'Meeting', 'Task', 'Social', 'General'],
      default: 'General'
    },
    createdByName: {
      type: String,
      default: 'Admin'
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    followUpDate: {
      type: String,
      default: null
    }
  },
  {
    timestamps: true
  }
);

const leadSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Lead name is required'],
      trim: true
    },
    email: {
      type: String,
      required: [true, 'Lead email is required'],
      trim: true,
      lowercase: true
    },
    phone: {
      type: String,
      default: '',
      trim: true
    },
    company: {
      type: String,
      default: '',
      trim: true
    },
    source: {
      type: String,
      enum: ['Website', 'Referral', 'Social Media', 'Cold Email', 'Direct', 'Event', 'Other'],
      default: 'Website'
    },
    status: {
      type: String,
      enum: ['New', 'Contacted', 'In Discussion', 'Converted', 'Lost'],
      default: 'New'
    },
    value: {
      type: Number,
      default: 0,
      min: [0, 'Lead value cannot be negative']
    },
    notes: [noteSchema],
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Lead', leadSchema);
