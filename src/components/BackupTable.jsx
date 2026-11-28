import React, { useState } from 'react';
import Icons from './Icons';

/**
 * Reusable BackupTable Component
 * Handles search, customizable headers, action menus and empty states
 */
export default function BackupTable({
  title,
  count,
  columns,
  data = [],
  searchPlaceholder = 'Search items...',
  searchKey = 'name',
  extraActions,
  emptyMessage = 'No records found.'
}) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredData = data.filter((item) => {
    if (!searchTerm) return true;
    const val = item[searchKey] ? String(item[searchKey]).toLowerCase() : '';
    return val.includes(searchTerm.toLowerCase());
  });

  return (
    <div className="table-card">
      <div className="table-header-toolbar">
        <div className="table-title">
          <span>{title}</span>
          {count !== undefined && <span className="table-count">{count}</span>}
        </div>

        <div className="table-actions-group">
          {searchPlaceholder && (
            <div className="table-search-box">
              <Icons.Search className="table-search-icon" size={15} />
              <input
                type="text"
                placeholder={searchPlaceholder}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          )}
          {extraActions}
        </div>
      </div>

      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col.key} style={col.width ? { width: col.width } : {}}>
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredData.length === 0 ? (
              <tr>
                <td colSpan={columns.length}>
                  <div className="table-empty-state">
                    <Icons.HardDrive className="table-empty-icon" size={40} />
                    <p>{emptyMessage}</p>
                  </div>
                </td>
              </tr>
            ) : (
              filteredData.map((row, idx) => (
                <tr key={row.id || idx}>
                  {columns.map((col) => (
                    <td key={col.key}>
                      {col.render ? col.render(row) : row[col.key]}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
