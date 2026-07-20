import React, { useState } from 'react';
import { useLeads } from '../context/LeadContext';
import { useAuth } from '../context/AuthContext';
import {
  X,
  User,
  Mail,
  Phone,
  Building,
  DollarSign,
  Calendar,
  MessageSquare,
  Plus,
  Trash2,
  Edit2,
  Clock,
  Send,
  Lock,
  Tag,
  CheckCircle2
} from 'lucide-react';

export const LeadDrawer = ({ onDeleteClick }) => {
  const { selectedLead, isLeadDrawerOpen, setIsLeadDrawerOpen, updateLeadStatus, addNote, deleteNote, openEditLeadModal } = useLeads();
  const { isAuthenticated, setIsAuthModalOpen } = useAuth();

  const [noteText, setNoteText] = useState('');
  const [noteType, setNoteType] = useState('Call');
  const [followUpDate, setFollowUpDate] = useState('');
  const [isSubmittingNote, setIsSubmittingNote] = useState(false);

  if (!isLeadDrawerOpen || !selectedLead) return null;

  const formattedValue = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(val || 0);
  };

  const handleAddNoteSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      setIsAuthModalOpen(true);
      return;
    }

    if (!noteText.trim()) return;

    setIsSubmittingNote(true);
    try {
      await addNote(selectedLead._id, {
        text: noteText,
        type: noteType,
        followUpDate: followUpDate || null
      });
      setNoteText('');
      setFollowUpDate('');
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmittingNote(false);
    }
  };

  const handleDeleteNote = async (noteId) => {
    if (!isAuthenticated) {
      setIsAuthModalOpen(true);
      return;
    }
    await deleteNote(selectedLead._id, noteId);
  };

  const notesList = selectedLead.notes || [];

  return (
    <div className="modal-overlay" style={{ justifyContent: 'flex-end', padding: 0 }}>
      <div
        className="glass-card"
        style={{
          width: '100%',
          maxWidth: '560px',
          height: '100vh',
          borderRadius: 0,
          background: 'var(--bg-secondary)',
          borderLeft: '1px solid var(--border-color)',
          display: 'flex',
          flexDirection: 'column',
          animation: 'slideLeft 0.25s cubic-bezier(0.4, 0, 0.2, 1)'
        }}
      >
        <style>{`@keyframes slideLeft { from { transform: translateX(100%); } to { transform: translateX(0); } }`}</style>

        {/* Drawer Header */}
        <div style={{
          padding: '20px 24px',
          borderBottom: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'var(--bg-card)'
        }}>
          <div>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Lead Overview & Timeline
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '2px' }}>
              {selectedLead.name}
            </h3>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              onClick={() => {
                if (!isAuthenticated) {
                  setIsAuthModalOpen(true);
                } else {
                  openEditLeadModal(selectedLead);
                }
              }}
              className="btn btn-secondary btn-icon"
              title="Edit Lead"
            >
              <Edit2 size={16} />
            </button>
            <button
              onClick={() => {
                if (!isAuthenticated) {
                  setIsAuthModalOpen(true);
                } else {
                  onDeleteClick(selectedLead);
                }
              }}
              className="btn btn-danger btn-icon"
              title="Delete Lead"
            >
              <Trash2 size={16} />
            </button>
            <button
              onClick={() => setIsLeadDrawerOpen(false)}
              className="btn btn-secondary btn-icon"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Drawer Scrollable Content */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '24px' }}>
          {/* Metadata Cards Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '12px',
            marginBottom: '24px'
          }}>
            <div style={{ padding: '12px 14px', borderRadius: '10px', background: 'var(--bg-input)', border: '1px solid var(--border-color)' }}>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '2px' }}>Email Address</span>
              <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', wordBreak: 'break-all', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Mail size={13} color="var(--primary)" /> {selectedLead.email}
              </div>
            </div>

            <div style={{ padding: '12px 14px', borderRadius: '10px', background: 'var(--bg-input)', border: '1px solid var(--border-color)' }}>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '2px' }}>Phone</span>
              <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Phone size={13} color="var(--primary)" /> {selectedLead.phone || 'N/A'}
              </div>
            </div>

            <div style={{ padding: '12px 14px', borderRadius: '10px', background: 'var(--bg-input)', border: '1px solid var(--border-color)' }}>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '2px' }}>Company</span>
              <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Building size={13} color="var(--primary)" /> {selectedLead.company || 'N/A'}
              </div>
            </div>

            <div style={{ padding: '12px 14px', borderRadius: '10px', background: 'var(--bg-input)', border: '1px solid var(--border-color)' }}>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '2px' }}>Deal Value</span>
              <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#34d399', display: 'flex', alignItems: 'center', gap: '4px' }}>
                {formattedValue(selectedLead.value)}
              </div>
            </div>
          </div>

          {/* Status & Source Row */}
          <div style={{
            padding: '14px 16px',
            borderRadius: '12px',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            marginBottom: '28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block' }}>Lead Source</span>
              <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)' }}>{selectedLead.source || 'Website'}</span>
            </div>
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '4px', textAlign: 'right' }}>Current Pipeline Status</span>
              <select
                className={`status-badge ${selectedLead.status.replace(/\s+/g, '-')}`}
                value={selectedLead.status}
                onChange={(e) => {
                  if (!isAuthenticated) setIsAuthModalOpen(true);
                  else updateLeadStatus(selectedLead._id, e.target.value);
                }}
                style={{ cursor: 'pointer', outline: 'none' }}
              >
                <option value="New">● NEW</option>
                <option value="Contacted">● CONTACTED</option>
                <option value="In Discussion">● IN DISCUSSION</option>
                <option value="Converted">● CONVERTED</option>
                <option value="Lost">● LOST</option>
              </select>
            </div>
          </div>

          {/* Section Divider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <MessageSquare size={18} color="var(--primary)" />
            <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              Communication History & Notes ({notesList.length})
            </h4>
          </div>

          {/* Add Note Form */}
          <form
            onSubmit={handleAddNoteSubmit}
            style={{
              padding: '16px',
              borderRadius: '12px',
              background: 'var(--bg-input)',
              border: '1px solid var(--border-color)',
              marginBottom: '24px'
            }}
          >
            <div style={{ marginBottom: '10px' }}>
              <textarea
                className="input-field"
                rows="3"
                style={{ width: '100%', resize: 'vertical' }}
                placeholder="Log a call summary, email response, or client meeting note..."
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
              ></textarea>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <select
                  className="input-field"
                  style={{ width: 'auto', padding: '6px 10px', fontSize: '0.8rem' }}
                  value={noteType}
                  onChange={(e) => setNoteType(e.target.value)}
                >
                  <option value="Call">📞 Call</option>
                  <option value="Email">✉️ Email</option>
                  <option value="Meeting">🤝 Meeting</option>
                  <option value="Task">📋 Task</option>
                  <option value="Social">💬 Social</option>
                  <option value="General">📝 General</option>
                </select>

                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Calendar size={14} color="var(--text-muted)" />
                  <input
                    type="date"
                    className="input-field"
                    style={{ width: 'auto', padding: '6px 8px', fontSize: '0.75rem' }}
                    title="Optional Follow-up Date"
                    value={followUpDate}
                    onChange={(e) => setFollowUpDate(e.target.value)}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmittingNote || !noteText.trim()}
                className="btn btn-primary btn-sm"
              >
                <Send size={14} /> {isSubmittingNote ? 'Saving...' : 'Add Note'}
              </button>
            </div>
          </form>

          {/* Timeline Notes List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {notesList.length === 0 ? (
              <div style={{
                textAlign: 'center',
                padding: '24px',
                color: 'var(--text-muted)',
                fontSize: '0.85rem',
                border: '1px dashed var(--border-color)',
                borderRadius: '12px'
              }}>
                No notes logged yet. Use the form above to track communication history.
              </div>
            ) : (
              notesList.map((note) => (
                <div
                  key={note._id}
                  style={{
                    padding: '14px',
                    borderRadius: '12px',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-color)',
                    position: 'relative'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        padding: '2px 8px',
                        borderRadius: '6px',
                        background: 'rgba(99, 102, 241, 0.15)',
                        color: 'var(--primary)'
                      }}>
                        {note.type || 'General'}
                      </span>
                      <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                        {note.createdByName || 'Admin'}
                      </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                        {new Date(note.createdAt).toLocaleDateString(undefined, {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                      {isAuthenticated && (
                        <button
                          onClick={() => handleDeleteNote(note._id)}
                          style={{
                            border: 'none',
                            background: 'transparent',
                            color: 'var(--text-muted)',
                            cursor: 'pointer',
                            padding: '2px'
                          }}
                          title="Delete Note"
                        >
                          <Trash2 size={14} color="#f87171" />
                        </button>
                      )}
                    </div>
                  </div>

                  <p style={{ fontSize: '0.85rem', color: 'var(--text-primary)', whiteSpace: 'pre-wrap', lineHeight: 1.5 }}>
                    {note.text}
                  </p>

                  {note.followUpDate && (
                    <div style={{
                      marginTop: '8px',
                      paddingTop: '6px',
                      borderTop: '1px dashed var(--border-color)',
                      fontSize: '0.75rem',
                      color: '#fbbf24',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}>
                      <Clock size={12} /> Scheduled Follow-up: <strong>{note.followUpDate}</strong>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
