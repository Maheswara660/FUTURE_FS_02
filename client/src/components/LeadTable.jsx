import React, { useState } from 'react';
import { useLeads } from '../context/LeadContext';
import { useAuth } from '../context/AuthContext';
import {
  MessageSquare,
  MoreVertical,
  Edit2,
  Trash2,
  Eye,
  Building,
  Mail,
  Phone,
  DollarSign,
  ChevronDown,
  Globe,
  Share2,
  Send,
  Calendar,
  Sparkles
} from 'lucide-react';

export const LeadTable = ({ onDeleteClick }) => {
  const { leads, loading, updateLeadStatus, openLeadDetails, openEditLeadModal } = useLeads();
  const { isAuthenticated, setIsAuthModalOpen } = useAuth();
  const [updatingId, setUpdatingId] = useState(null);

  const formattedValue = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(val || 0);
  };

  const handleStatusChange = async (leadId, newStatus) => {
    if (!isAuthenticated) {
      setIsAuthModalOpen(true);
      return;
    }
    setUpdatingId(leadId);
    try {
      await updateLeadStatus(leadId, newStatus);
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) {
    return (
      <div className="glass-card" style={{ padding: '40px', textAlign: 'center' }}>
        <div className="spinner" style={{
          width: '32px',
          height: '32px',
          border: '3px solid var(--border-color)',
          borderTopColor: 'var(--primary)',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite',
          margin: '0 auto 12px auto'
        }}></div>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Loading pipeline leads...</p>
        <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (leads.length === 0) {
    return (
      <div className="glass-card" style={{ padding: '48px 24px', textAlign: 'center' }}>
        <div style={{
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          background: 'rgba(99, 102, 241, 0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 16px auto',
          color: 'var(--primary)'
        }}>
          <Sparkles size={28} />
        </div>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '6px' }}>
          No leads found
        </h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', maxWidth: '400px', margin: '0 auto' }}>
          Try clearing your search query, adjusting your status/source filters, or click "New Lead" to create a new client inquiry.
        </p>
      </div>
    );
  }

  return (
    <div className="glass-card" style={{ overflow: 'hidden', padding: 0 }}>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{
              background: 'var(--bg-secondary)',
              borderBottom: '1px solid var(--border-color)',
              fontSize: '0.75rem',
              fontWeight: 700,
              color: 'var(--text-secondary)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}>
              <th style={{ padding: '14px 20px' }}>Client Lead</th>
              <th style={{ padding: '14px 20px' }}>Company & Source</th>
              <th style={{ padding: '14px 20px' }}>Pipeline Status</th>
              <th style={{ padding: '14px 20px' }}>Deal Value</th>
              <th style={{ padding: '14px 20px' }}>Notes & History</th>
              <th style={{ padding: '14px 20px', textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => {
              const notesCount = lead.notes ? lead.notes.length : 0;
              const isUpdating = updatingId === lead._id;

              return (
                <tr
                  key={lead._id}
                  style={{
                    borderBottom: '1px solid var(--border-color)',
                    transition: 'background-color 0.15s ease',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-card-hover)'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                  onClick={() => openLeadDetails(lead)}
                >
                  {/* Lead Name & Email */}
                  <td style={{ padding: '16px 20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2) 0%, rgba(168, 85, 247, 0.2) 100%)',
                        color: 'var(--primary)',
                        border: '1px solid rgba(99, 102, 241, 0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 700,
                        fontSize: '0.9rem',
                        flexShrink: 0
                      }}>
                        {lead.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)' }}>
                          {lead.name}
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
                          <Mail size={12} /> {lead.email}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Company & Source */}
                  <td style={{ padding: '16px 20px' }}>
                    <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Building size={14} color="var(--text-muted)" />
                      {lead.company || 'Individual / Personal'}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                      Source: <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{lead.source || 'Website'}</span>
                    </div>
                  </td>

                  {/* Status update dropdown */}
                  <td style={{ padding: '16px 20px' }} onClick={(e) => e.stopPropagation()}>
                    <div style={{ position: 'relative', display: 'inline-block' }}>
                      <select
                        className={`status-badge ${lead.status.replace(/\s+/g, '-')}`}
                        value={lead.status}
                        disabled={isUpdating}
                        onChange={(e) => handleStatusChange(lead._id, e.target.value)}
                        style={{
                          cursor: 'pointer',
                          paddingRight: '22px',
                          appearance: 'none',
                          WebkitAppearance: 'none',
                          outline: 'none',
                          fontFamily: 'var(--font-body)'
                        }}
                      >
                        <option value="New">● NEW</option>
                        <option value="Contacted">● CONTACTED</option>
                        <option value="In Discussion">● IN DISCUSSION</option>
                        <option value="Converted">● CONVERTED</option>
                        <option value="Lost">● LOST</option>
                      </select>
                      <ChevronDown
                        size={12}
                        style={{
                          position: 'absolute',
                          right: '8px',
                          top: '50%',
                          transform: 'translateY(-50%)',
                          pointerEvents: 'none',
                          opacity: 0.7
                        }}
                      />
                    </div>
                  </td>

                  {/* Deal Value */}
                  <td style={{ padding: '16px 20px' }}>
                    <div style={{ fontSize: '0.95rem', fontWeight: 700, color: lead.status === 'Converted' ? '#34d399' : 'var(--text-primary)' }}>
                      {formattedValue(lead.value)}
                    </div>
                  </td>

                  {/* Notes count indicator */}
                  <td style={{ padding: '16px 20px' }}>
                    <div style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '4px 10px',
                      borderRadius: '8px',
                      background: notesCount > 0 ? 'rgba(99, 102, 241, 0.1)' : 'var(--bg-input)',
                      color: notesCount > 0 ? 'var(--primary)' : 'var(--text-muted)',
                      fontSize: '0.8rem',
                      fontWeight: 600
                    }}>
                      <MessageSquare size={14} />
                      {notesCount} {notesCount === 1 ? 'note' : 'notes'}
                    </div>
                  </td>

                  {/* Actions */}
                  <td style={{ padding: '16px 20px', textAlign: 'right' }} onClick={(e) => e.stopPropagation()}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '6px' }}>
                      <button
                        onClick={() => openLeadDetails(lead)}
                        className="btn btn-secondary btn-icon"
                        title="View Details & Notes Timeline"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        onClick={() => {
                          if (!isAuthenticated) {
                            setIsAuthModalOpen(true);
                          } else {
                            openEditLeadModal(lead);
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
                            onDeleteClick(lead);
                          }
                        }}
                        className="btn btn-danger btn-icon"
                        title="Delete Lead"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
