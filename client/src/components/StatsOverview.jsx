import React from 'react';
import { useLeads } from '../context/LeadContext';
import { Users, UserPlus, CheckCircle2, DollarSign, TrendingUp } from 'lucide-react';

export const StatsOverview = () => {
  const { stats, loading } = useLeads();

  const formattedValue = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(val || 0);
  };

  const statCards = [
    {
      title: 'Total Pipeline Leads',
      value: stats?.totalLeads ?? 0,
      icon: Users,
      color: '#6366f1',
      bgColor: 'rgba(99, 102, 241, 0.15)',
      borderColor: 'rgba(99, 102, 241, 0.3)',
      subtitle: `${stats?.contactedLeads || 0} contacted, ${stats?.inDiscussionLeads || 0} in discussion`
    },
    {
      title: 'New Inquiries',
      value: stats?.newLeads ?? 0,
      icon: UserPlus,
      color: '#60a5fa',
      bgColor: 'rgba(59, 130, 246, 0.15)',
      borderColor: 'rgba(59, 130, 246, 0.3)',
      subtitle: 'Awaiting initial outreach'
    },
    {
      title: 'Converted Clients',
      value: stats?.convertedLeads ?? 0,
      icon: CheckCircle2,
      color: '#34d399',
      bgColor: 'rgba(16, 185, 129, 0.15)',
      borderColor: 'rgba(16, 185, 129, 0.3)',
      subtitle: `Conversion Rate: ${stats?.conversionRate || 0}%`
    },
    {
      title: 'Pipeline Revenue',
      value: formattedValue(stats?.totalPipelineValue),
      icon: DollarSign,
      color: '#fbbf24',
      bgColor: 'rgba(245, 158, 11, 0.15)',
      borderColor: 'rgba(245, 158, 11, 0.3)',
      subtitle: `Won revenue: ${formattedValue(stats?.convertedValue)}`
    }
  ];

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
      gap: '16px',
      marginBottom: '24px'
    }}>
      {statCards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <div
            key={idx}
            className="glass-card"
            style={{
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
              <div>
                <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                  {card.title}
                </span>
                <h3 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '4px' }}>
                  {loading ? '...' : card.value}
                </h3>
              </div>
              <div style={{
                width: '44px',
                height: '44px',
                borderRadius: '12px',
                background: card.bgColor,
                border: `1px solid ${card.borderColor}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: card.color
              }}>
                <Icon size={22} />
              </div>
            </div>
            <div style={{
              fontSize: '0.75rem',
              color: 'var(--text-muted)',
              marginTop: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}>
              <TrendingUp size={12} color={card.color} />
              {card.subtitle}
            </div>
          </div>
        );
      })}
    </div>
  );
};
