import './ConnectionLines.css';

/**
 * ConnectionLines - SVG layer for drawing connections between storylets
 */
export default function ConnectionLines({ storylets }) {
  const connections = [];

  storylets.forEach(storylet => {
    storylet.branches?.forEach(branch => {
      if (branch.linkedStoryletId) {
        const target = storylets.find(s => s.id === branch.linkedStoryletId);
        if (target) {
          connections.push({
            id: `${storylet.id}-${branch.id}`,
            x1: storylet.position.x + 90,
            y1: storylet.position.y + 75,
            x2: target.position.x + 90,
            y2: target.position.y + 75
          });
        }
      }
    });
  });

  return (
    <svg className="connection-lines" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
      <defs>
        <marker
          id="arrowhead"
          markerWidth="10"
          markerHeight="10"
          refX="9"
          refY="3"
          orient="auto"
        >
          <polygon points="0 0, 10 3, 0 6" fill="#666" />
        </marker>
      </defs>
      {connections.map(conn => (
        <line
          key={conn.id}
          x1={conn.x1}
          y1={conn.y1}
          x2={conn.x2}
          y2={conn.y2}
          stroke="#666"
          strokeWidth="2"
          markerEnd="url(#arrowhead)"
        />
      ))}
    </svg>
  );
}
