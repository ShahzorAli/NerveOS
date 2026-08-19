export default function Loading() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      padding: '24px 0',
      opacity: 0.7,
      animation: 'fadeIn 0.2s ease-in-out'
    }}>
      <div style={{
        height: 38,
        width: 240,
        borderRadius: 8,
        background: '#E2E8F0',
        animation: 'pulse 1.5s infinite ease-in-out'
      }} />
      <div style={{
        height: 120,
        width: '100%',
        borderRadius: 12,
        background: '#F1F5F9',
        animation: 'pulse 1.5s infinite ease-in-out'
      }} />
      <div style={{
        height: 300,
        width: '100%',
        borderRadius: 12,
        background: '#F1F5F9',
        animation: 'pulse 1.5s infinite ease-in-out'
      }} />
    </div>
  );
}
