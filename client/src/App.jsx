import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LeadProvider, useLeads } from './context/LeadContext';
import { Navbar } from './components/Navbar';
import { StatsOverview } from './components/StatsOverview';
import { FilterBar } from './components/FilterBar';
import { LeadTable } from './components/LeadTable';
import { LeadKanban } from './components/LeadKanban';
import { LeadModal } from './components/LeadModal';
import { LeadDrawer } from './components/LeadDrawer';
import { AuthModal } from './components/AuthModal';
import { ConfirmDialog } from './components/ConfirmDialog';
import { ShieldAlert, ExternalLink, Github, CheckCircle2, AlertCircle, Info } from 'lucide-react';

const MainDashboard = () => {
  const { viewMode, toast, deleteLead, leads } = useLeads();
  const { isAuthenticated, setIsAuthModalOpen } = useAuth();

  const [deletingLead, setDeletingLead] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleConfirmDelete = async () => {
    if (!deletingLead) return;
    setIsDeleting(true);
    try {
      await deleteLead(deletingLead._id);
      setDeletingLead(null);
    } catch (err) {
      console.error(err);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      {/* Main Container */}
      <main style={{ flex: 1, maxWidth: '1280px', width: '100%', margin: '0 auto', padding: '24px 16px' }}>
        
        {/* Toast Notification Container */}
        {toast && (
          <div style={{
            position: 'fixed',
            top: '80px',
            right: '24px',
            zIndex: 1000,
            padding: '12px 18px',
            borderRadius: '12px',
            background: toast.type === 'error' ? 'rgba(239, 68, 68, 0.9)' : toast.type === 'success' ? 'rgba(16, 185, 129, 0.9)' : 'rgba(99, 102, 241, 0.9)',
            color: '#ffffff',
            boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            fontSize: '0.85rem',
            fontWeight: 600,
            animation: 'slideUp 0.2s ease-out'
          }}>
            {toast.type === 'error' ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}
            {toast.message}
          </div>
        )}

        {/* Read-Only Guest Notice */}
        {!isAuthenticated && (
          <div style={{
            padding: '12px 18px',
            borderRadius: '12px',
            background: 'rgba(99, 102, 241, 0.1)',
            border: '1px solid rgba(99, 102, 241, 0.25)',
            marginBottom: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <ShieldAlert size={20} color="var(--primary)" />
              <span style={{ fontSize: '0.85rem', color: 'var(--text-primary)' }}>
                <strong>Guest Preview Mode:</strong> You are viewing live pipeline data. Sign in as Admin to add leads, update statuses, or log notes.
              </span>
            </div>
            <button
              onClick={() => setIsAuthModalOpen(true)}
              className="btn btn-primary btn-sm"
            >
              Sign In as Admin
            </button>
          </div>
        )}

        {/* Analytics Header Metrics */}
        <StatsOverview />

        {/* Search & Filter Controls */}
        <FilterBar />

        {/* Pipeline Views */}
        {viewMode === 'table' ? (
          <LeadTable onDeleteClick={(lead) => setDeletingLead(lead)} />
        ) : (
          <LeadKanban />
        )}
      </main>

      {/* Footer */}
      <footer style={{
        padding: '24px 16px',
        borderTop: '1px solid var(--border-color)',
        background: 'var(--bg-secondary)',
        marginTop: 'auto'
      }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '16px',
          fontSize: '0.8rem',
          color: 'var(--text-secondary)'
        }}>
          <div>
            © 2026 <strong>NexusCRM</strong> — Client Lead Management System | FUTURE_FS_02
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <span>Frontend: <strong>React + Vite</strong></span>
            <span>Backend: <strong>Express + Node.js</strong></span>
            <span>Database: <strong>MongoDB Atlas / DataStore</strong></span>
          </div>
        </div>
      </footer>

      {/* Interactive Modals */}
      <LeadModal />
      <LeadDrawer onDeleteClick={(lead) => setDeletingLead(lead)} />
      <AuthModal />
      <ConfirmDialog
        isOpen={!!deletingLead}
        onClose={() => setDeletingLead(null)}
        onConfirm={handleConfirmDelete}
        title="Delete Lead"
        message={deletingLead ? `Are you sure you want to permanently delete lead "${deletingLead.name}"? All associated notes and communication history will be removed.` : ''}
        isDeleting={isDeleting}
      />
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <LeadProvider>
        <MainDashboard />
      </LeadProvider>
    </AuthProvider>
  );
}
