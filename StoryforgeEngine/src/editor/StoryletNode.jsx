import { useRef, useState } from 'react';
import './StoryletNode.css';

/**
 * StoryletNode - Draggable node representing a storylet in the visual editor
 */
export default function StoryletNode({ storylet, onMove, onSelect, isSelected, zoom, pan }) {
  const nodeRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  const handleMouseDown = (e) => {
    if (e.button !== 0) return;
    
    e.stopPropagation();
    setIsDragging(true);
    onSelect(storylet.id);

    const rect = nodeRef.current.getBoundingClientRect();
    const canvasX = (rect.left - pan.x) / zoom;
    const canvasY = (rect.top - pan.y) / zoom;
    
    setDragOffset({
      x: (e.clientX - pan.x) / zoom - canvasX,
      y: (e.clientY - pan.y) / zoom - canvasY
    });

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;

    const x = (e.clientX - pan.x) / zoom - dragOffset.x;
    const y = (e.clientY - pan.y) / zoom - dragOffset.y;

    onMove(storylet.id, { x, y });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    document.removeEventListener('mousemove', handleMouseMove);
    document.removeEventListener('mouseup', handleMouseUp);
  };

  const branchCount = storylet.branches?.length || 0;
  const conditionCount = storylet.conditions?.length || 0;

  return (
    <div
      ref={nodeRef}
      className={`storylet-node ${isSelected ? 'selected' : ''} ${isDragging ? 'dragging' : ''}`}
      style={{
        left: `${storylet.position.x}px`,
        top: `${storylet.position.y}px`
      }}
      onMouseDown={handleMouseDown}
    >
      <div className="storylet-header">
        <h3>{storylet.title || 'Untitled'}</h3>
        {storylet.pinned && <span className="pinned-badge">📌</span>}
      </div>
      <div className="storylet-content">
        {storylet.content ? (
          <p>{storylet.content.substring(0, 60)}{storylet.content.length > 60 ? '...' : ''}</p>
        ) : (
          <p className="empty">Double-click to edit</p>
        )}
      </div>
      <div className="storylet-footer">
        <span className="badge">{branchCount} {branchCount === 1 ? 'branch' : 'branches'}</span>
        {conditionCount > 0 && <span className="badge condition">{conditionCount} conditions</span>}
      </div>
    </div>
  );
}
