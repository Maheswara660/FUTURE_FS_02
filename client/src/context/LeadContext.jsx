import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { api } from '../services/api';
import confetti from 'canvas-confetti';

const LeadContext = createContext();

export const LeadProvider = ({ children }) => {
  const [leads, setLeads] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filters & Controls
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sourceFilter, setSourceFilter] = useState('All');
  const [sortOption, setSortOption] = useState('newest');
  const [viewMode, setViewMode] = useState('table'); // 'table' | 'kanban'

  // Modals & Drawers
  const [selectedLead, setSelectedLead] = useState(null);
  const [isLeadDrawerOpen, setIsLeadDrawerOpen] = useState(false);
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);
  const [editingLead, setEditingLead] = useState(null);

  // Toast notifications
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const fetchStats = useCallback(async () => {
    try {
      const res = await api.getStats();
      if (res.success) setStats(res.stats);
    } catch (err) {
      console.error('Error fetching stats:', err);
    }
  }, []);

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = {};
      if (searchQuery) params.search = searchQuery;
      if (statusFilter !== 'All') params.status = statusFilter;
      if (sourceFilter !== 'All') params.source = sourceFilter;
      if (sortOption) params.sort = sortOption;

      const res = await api.getLeads(params);
      if (res.success) {
        setLeads(res.leads);
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch leads');
      showToast(err.message || 'Failed to fetch leads', 'error');
    } finally {
      setLoading(false);
    }
  }, [searchQuery, statusFilter, sourceFilter, sortOption]);

  useEffect(() => {
    fetchLeads();
    fetchStats();
  }, [fetchLeads, fetchStats]);

  // Lead Operations
  const createLead = async (leadData) => {
    try {
      const res = await api.createLead(leadData);
      if (res.success) {
        showToast(`Lead "${res.lead.name}" created successfully!`, 'success');
        fetchLeads();
        fetchStats();
        return res.lead;
      }
    } catch (err) {
      showToast(err.message || 'Failed to create lead', 'error');
      throw err;
    }
  };

  const updateLead = async (id, leadData) => {
    try {
      const res = await api.updateLead(id, leadData);
      if (res.success) {
        showToast(`Lead updated successfully`, 'success');
        fetchLeads();
        fetchStats();
        if (selectedLead && selectedLead._id === id) {
          setSelectedLead(res.lead);
        }
        return res.lead;
      }
    } catch (err) {
      showToast(err.message || 'Failed to update lead', 'error');
      throw err;
    }
  };

  const updateLeadStatus = async (id, newStatus) => {
    try {
      const res = await api.updateLeadStatus(id, newStatus);
      if (res.success) {
        if (newStatus === 'Converted') {
          try {
            confetti({
              particleCount: 80,
              spread: 70,
              origin: { y: 0.6 }
            });
          } catch (e) {
            // ignore if canvas context issue
          }
          showToast(`🎉 Lead converted successfully!`, 'success');
        } else {
          showToast(`Lead status updated to ${newStatus}`, 'info');
        }

        fetchLeads();
        fetchStats();
        if (selectedLead && selectedLead._id === id) {
          setSelectedLead(res.lead);
        }
        return res.lead;
      }
    } catch (err) {
      showToast(err.message || 'Failed to update status', 'error');
      throw err;
    }
  };

  const deleteLead = async (id) => {
    try {
      const res = await api.deleteLead(id);
      if (res.success) {
        showToast('Lead deleted successfully', 'success');
        fetchLeads();
        fetchStats();
        if (selectedLead && selectedLead._id === id) {
          setIsLeadDrawerOpen(false);
          setSelectedLead(null);
        }
      }
    } catch (err) {
      showToast(err.message || 'Failed to delete lead', 'error');
      throw err;
    }
  };

  // Notes Operations
  const addNote = async (leadId, noteData) => {
    try {
      const res = await api.addNote(leadId, noteData);
      if (res.success) {
        showToast('Note added successfully', 'success');
        if (selectedLead && selectedLead._id === leadId) {
          setSelectedLead(res.lead);
        }
        fetchLeads();
        return res.note;
      }
    } catch (err) {
      showToast(err.message || 'Failed to add note', 'error');
      throw err;
    }
  };

  const deleteNote = async (leadId, noteId) => {
    try {
      const res = await api.deleteNote(leadId, noteId);
      if (res.success) {
        showToast('Note removed', 'info');
        if (selectedLead && selectedLead._id === leadId) {
          setSelectedLead(res.lead);
        }
        fetchLeads();
      }
    } catch (err) {
      showToast(err.message || 'Failed to delete note', 'error');
      throw err;
    }
  };

  const openLeadDetails = (lead) => {
    setSelectedLead(lead);
    setIsLeadDrawerOpen(true);
  };

  const openAddLeadModal = () => {
    setEditingLead(null);
    setIsLeadModalOpen(true);
  };

  const openEditLeadModal = (lead) => {
    setEditingLead(lead);
    setIsLeadModalOpen(true);
  };

  return (
    <LeadContext.Provider
      value={{
        leads,
        stats,
        loading,
        error,
        searchQuery,
        setSearchQuery,
        statusFilter,
        setStatusFilter,
        sourceFilter,
        setSourceFilter,
        sortOption,
        setSortOption,
        viewMode,
        setViewMode,
        selectedLead,
        setSelectedLead,
        isLeadDrawerOpen,
        setIsLeadDrawerOpen,
        isLeadModalOpen,
        setIsLeadModalOpen,
        editingLead,
        toast,
        showToast,
        fetchLeads,
        fetchStats,
        createLead,
        updateLead,
        updateLeadStatus,
        deleteLead,
        addNote,
        deleteNote,
        openLeadDetails,
        openAddLeadModal,
        openEditLeadModal
      }}
    >
      {children}
    </LeadContext.Provider>
  );
};

export const useLeads = () => {
  const context = useContext(LeadContext);
  if (!context) {
    throw new Error('useLeads must be used within a LeadProvider');
  }
  return context;
};
