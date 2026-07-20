import React from 'react';
import { useLeads } from '../context/LeadContext';
import { useAuth } from '../context/AuthContext';
import { MessageSquare, DollarSign, Building, Mail, ChevronRight, ChevronLeft } from 'lucide-react';

const STATUS_COLUMNS = [
  { id: 'New', title: 'New Leads', color: '#60a5fa', borderColor: 'rgba(59, 130, 246, 0.4)' },
  { id: 'Contacted', title: 'Contacted', color: '#c084fc', borderColor: 'rgba(168, 85, 247, 0.4)' },
  { id: 'In Discussion', title: 'In Discussion', color: '#fbbf24', borderColor: 'rgba(245, 158, 11, 0.4)' },
  { id: 'Converted', title: 'Converted', color: '#34d399', borderColor: 'rgba(16, 185, 129, 0.4)' },
  { id: 'Lost', title: 'Lost / Closed', color: '#f87171', borderColor: 'rgba(239, 68, 68, 0.4)' }
];

export const LeadKanban = () => {
  const { leads, loading, updateLeadStatus, openLeadDetails } = useLeads();
  const { isAuthenticated, setIsAuthModalOpen } = useAuth();

  const formattedValue = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(val || 0);
  };

  const handleMoveStatus = async (e, leadId, currentStatus, direction) => {
    e.stopPropagation();
    if (!isAuthenticated) {
      setIsAuthModalOpen(true);
      return;
    }

    const currentIndex = STATUS_COLUMNS.findIndex(c => c.id === currentStatus);
    let nextIndex = currentIndex + direction;
    if (nextIndex >= 0 && nextIndex < STATUS_COLUMNS.length) {
      await updateLeadStatus(leadId, STATUS_COLUMNS[nextIndex].id);
    }
  };

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
      gap: '16px',
      overflowX: 'auto',
      paddingBottom: '16px'
    }}>
      {STATUS_COLUMNS.map((column) => {
        const columnLeads = leads.filter(l => l.status === column.id);
        const columnValue = columnLeads.reduce((sum, l) => sum + (Number(l.value) || 0), 0);

        return (
          <div
            key={column.id}
            className="glass-card"
            style={{
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              minHeight: '450px',
              background: 'var(--bg-secondary)',
              borderTop: `3px solid ${column.color}`
            }}
          >
            {/* Column Header */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '14px',
              paddingBottom: '10px',
              borderBottom: '1px solid var(--border-color)'
            }}>
              <div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: column.color }}></span>
                  {column.title}
                </h4>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                  Total: <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{formattedValue(columnValue)}</span>
                </div>
              </div>
              <span style={{
                fontSize: '0.75rem',
                fontWeight: 800,
                padding: '2px 8px',
                borderRadius: '12px',
                background: 'var(--bg-input)',
                color: column.color,
                border: `1px solid ${column.borderColor}`
              }}>
                {columnLeads.length}
              </span>
            </div>

            {/* Column Cards List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
              {columnLeads.length === 0 ? (
                <div style={{
                  padding: '24px 12px',
                  textAlign: 'center',
                  fontSize: '0.8rem',
                  color: 'var(--text-muted)',
                  border: '1px dashed var(--border-color)',
                  borderRadius: '12px',
                  margin: 'auto 0'
                }}>
                  No leads in {column.title}
                </div>
              ) : (
                columnLeads.map((lead) => (
                  <div
                    key={lead._id}
                    style={{
                      padding: '14px',
                      borderRadius: '12px',
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border-color)',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                      cursor: 'pointer',
                      transition: 'transform 0.15s ease, border-color 0.15s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.borderColor = column.color;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.borderColor = 'var(--border-color)';
                    }}
                    onClick={() => openLeadDetails(lead)}
                  >
                    <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: '4px' }}>
                      {lead.name}
                    </div>

                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '8px' }}>
                      <Building size={12} /> {lead.company || 'No Company'}
                    </div>

                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      paddingTop: '8px',
                      borderTop: '1px solid var(--border-color)',
                      marginTop: '8px'
                    }}>
                      <span style={{ fontSize: '0.85rem', fontWeight: 700, color: column.color }}>
                        {formattedValue(lead.value)}
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '2px' }}>
                          <MessageSquare size={12} /> {lead.notes ? lead.notes.length : 0}
                        </span>

                        {/* Quick move buttons */}
                        <div style={{ display: 'flex', gap: '2px' }}>
                          {STATUS_COLUMNS.findIndex(c => c.id === lead.status) > 0 && (
                            <button
                              onClick={(e) => handleMoveStatus(e, lead._id, lead.status, -1)}
                              className="btn btn-secondary btn-sm"
                              style={{ padding: '2px 4px', fontSize: '0.7rem' }}
                              title="Move Left"
                            >
                              <ChevronLeft size={12} />
                            </button>
                          )}
                          {STATUS_COLUMNS.findIndex(c => c.id === lead.status) < STATUS_COLUMNS.length - 1 && (
                            <button
                              onClick={(e) => handleMoveStatus(e, lead._id, lead.status, 1)}
                              className="btn btn-secondary btn-sm"
                              style={{ padding: '2px 4px', fontSize: '0.7rem' }}
                              title="Move Right"
                            >
                              <ChevronRight size={12} />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
