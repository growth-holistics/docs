import React from 'react';

export function EventProperty({ name, children }) {
  return (
    <div style={{ display: 'contents' }}>
      <div style={{ padding: '6px 1.5rem 6px 0', alignSelf: 'start' }}>
        <code>{name}</code>
      </div>
      <div style={{ padding: '6px 0', alignSelf: 'start' }}>
        {children}
      </div>
    </div>
  );
}

export function EventProperties({ children }) {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '180px 1fr',
      marginBottom: '1rem',
    }}>
      {children}
    </div>
  );
}
