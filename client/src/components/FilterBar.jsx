import React from 'react';
import { useLeads } from '../context/LeadContext';
import { Search, Filter, LayoutGrid, List, RotateCcw, ArrowUpDown } from 'lucide-react';

export const FilterBar = () => {
  const {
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
    leads
  } = useLeads();

  const resetFilters = () => {
    setSearchQuery('');
    setStatusFilter('All');
    setSourceFilter('All');
    setSortOption('newest');
  };

  const isFiltered = searchQuery !== '' || statusFilter !== 'All' || sourceFilter !== 'All' || sortOption !== 'newest';

  return (
    <div className="glass-card" style={{ padding: '16px 20px', marginBottom: '20px' }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        {/* Search Bar */}
        <div style={{ flex: '1 1 280px', position: 'relative' }}>
          <Search
            size={16}
            style={{
              position: 'absolute',
              left: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--text-secondary)'
            }}
          />
          <input
            type="text"
            className="input-field"
            style={{ paddingLeft: '38px' }}
            placeholder="Search leads by name, email, or company..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Filter Controls Group */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          {/* Status Filter */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Status:</span>
            <select
              className="input-field"
              style={{ width: 'auto', padding: '8px 12px', fontSize: '0.85rem' }}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="New">New</option>
              <option value="Contacted">Contacted</option>
              <option value="In Discussion">In Discussion</option>
              <option value="Converted">Converted</option>
              <option value="Lost">Lost</option>
            </select>
          </div>

          {/* Source Filter */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Source:</span>
            <select
              className="input-field"
              style={{ width: 'auto', padding: '8px 12px', fontSize: '0.85rem' }}
              value={sourceFilter}
              onChange={(e) => setSourceFilter(e.target.value)}
            >
              <option value="All">All Sources</option>
              <option value="Website">Website</option>
              <option value="Referral">Referral</option>
              <option value="Social Media">Social Media</option>
              <option value="Cold Email">Cold Email</option>
              <option value="Direct">Direct</option>
              <option value="Event">Event</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Sorting */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Sort:</span>
            <select
              className="input-field"
              style={{ width: 'auto', padding: '8px 12px', fontSize: '0.85rem' }}
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="value_desc">Highest Value</option>
              <option value="value_asc">Lowest Value</option>
              <option value="name_asc">Name (A-Z)</option>
            </select>
          </div>

          {/* Reset Filters */}
          {isFiltered && (
            <button
              onClick={resetFilters}
              className="btn btn-secondary btn-sm"
              title="Reset all filters"
              style={{ padding: '8px 12px' }}
            >
              <RotateCcw size={14} /> Reset
            </button>
          )}

          {/* View Mode Toggle */}
          <div style={{
            display: 'flex',
            background: 'var(--bg-input)',
            borderRadius: '10px',
            padding: '2px',
            border: '1px solid var(--border-color)',
            marginLeft: '4px'
          }}>
            <button
              onClick={() => setViewMode('table')}
              style={{
                padding: '6px 10px',
                borderRadius: '8px',
                border: 'none',
                background: viewMode === 'table' ? 'var(--primary)' : 'transparent',
                color: viewMode === 'table' ? '#fff' : 'var(--text-secondary)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '0.8rem',
                fontWeight: 600
              }}
              title="Table View"
            >
              <List size={15} /> Table
            </button>
            <button
              onClick={() => setViewMode('kanban')}
              style={{
                padding: '6px 10px',
                borderRadius: '8px',
                border: 'none',
                background: viewMode === 'kanban' ? 'var(--primary)' : 'transparent',
                color: viewMode === 'kanban' ? '#fff' : 'var(--text-secondary)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '0.8rem',
                fontWeight: 600
              }}
              title="Kanban Pipeline View"
            >
              <LayoutGrid size={15} /> Kanban
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
