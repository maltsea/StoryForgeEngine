import { useRef, useState, useCallback } from 'react';
import StoryletNode from './StoryletNode';
import ConnectionLines from './ConnectionLines';
import './Canvas.css';

/**
 * Canvas - Main visual editor canvas with drag, pan, and zoom
 */
export default function Canvas({ storylets, onStoryletMove, onStoryletSelect, selectedStoryletId, onCanvasClick }) {
  const canvasRef = useRef(null);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });

  const handleWheel = useCallback((e) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    const newZoom = Math.max(0.1, Math.min(3, zoom * delta));
    setZoom(newZoom);
  }, [zoom]);

  const handleMouseDown = useCallback((e) => {
    if (e.button === 1 || (e.button === 0 && e.shiftKey)) {
      setIsPanning(true);
      setPanStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
      e.preventDefault();
    }
  }, [pan]);

  const handleMouseMove = useCallback((e) => {
    if (isPanning) {
      setPan({ x: e.clientX - panStart.x, y: e.clientY - panStart.y });
    }
  }, [isPanning, panStart]);

  const handleMouseUp = useCallback(() => {
    setIsPanning(false);
  }, []);

  const handleCanvasClick = useCallback((e) => {
    if (e.target === e.currentTarget) {
      onCanvasClick?.();
    }
  }, [onCanvasClick]);

  return (
    <div
      ref={canvasRef}
      className="canvas"
      onWheel={handleWheel}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onClick={handleCanvasClick}
    >
      <div
        className="canvas-content"
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`
        }}
      >
        <ConnectionLines storylets={storylets} />
        
        {storylets.map(storylet => (
          <StoryletNode
            key={storylet.id}
            storylet={storylet}
            onMove={onStoryletMove}
            onSelect={onStoryletSelect}
            isSelected={storylet.id === selectedStoryletId}
            zoom={zoom}
            pan={pan}
          />
        ))}
      </div>
    </div>
  );
}
