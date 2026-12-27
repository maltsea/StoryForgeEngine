import './Toolbar.css';

/**
 * Toolbar - Top toolbar with actions for the editor
 */
export default function Toolbar({ onNewStorylet, onNewQuality, onExportWeb, onExportJSON, onSave, onLoad }) {
  return (
    <div className="toolbar">
      <div className="toolbar-section">
        <h1>Storylet Engine</h1>
      </div>
      <div className="toolbar-section">
        <button onClick={onNewStorylet}>+ New Storylet</button>
        <button onClick={onNewQuality}>+ New Quality</button>
      </div>
      <div className="toolbar-section">
        <button onClick={onSave}>Save Project</button>
        <button onClick={onLoad}>Load Project</button>
        <button className="export-btn" onClick={onExportWeb}>Export to Web</button>
        <button className="export-btn" onClick={onExportJSON}>Export JSON</button>
      </div>
    </div>
  );
}
