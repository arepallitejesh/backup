import React from 'react';

/**
 * Reusable StatCard Component
 * Displays key metrics on dashboards and reporting pages
 */
export default function StatCard({
  title,
  value,
  subtext,
  icon: Icon,
  color = 'blue',
  badgeText,
  badgeType = 'positive'
}) {
  return (
    <div className="stat-card">
      <div className="stat-card-header">
        <span className="stat-card-title">{title}</span>
        {Icon && (
          <div className={`stat-card-icon ${color}`}>
            <Icon size={20} />
          </div>
        )}
      </div>

      <div className="stat-card-value">{value}</div>

      <div className="stat-card-subtext">
        {badgeText && (
          <span className={`stat-badge-sub ${badgeType}`}>
            {badgeText}
          </span>
        )}
        <span>{subtext}</span>
      </div>
    </div>
  );
}
