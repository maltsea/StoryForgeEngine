import { useState } from 'react';
import Canvas from './editor/Canvas';
import EditorPanel from './editor/EditorPanel';
import Toolbar from './editor/Toolbar';
import StoryletPlayer from './runtime/StoryletPlayer';
import { StoryletEngine } from './engine/StoryletEngine';
import { Quality } from './engine/Quality';
import { Storylet } from './engine/Storylet';
import './App.css';

function App() {
  const [mode, setMode] = useState('editor');
  const [engine, setEngine] = useState(() => {
    const eng = new StoryletEngine();
    
    const health = new Quality('health', 'Health', 100, 'stats', 'Your health points');
    health.setRange(0, 100);
    const courage = new Quality('courage', 'Courage', 0, 'stats', 'Your bravery level');
    const gold = new Quality('gold', 'Gold', 10, 'inventory', 'Currency');
    
    eng.addQuality(health);
    eng.addQuality(courage);
    eng.addQuality(gold);
    
    const startStorylet = new Storylet(
      'start',
      'The Beginning',
      'You stand at the entrance of a mysterious cave. A cold wind blows from within.',
      [],
      []
    );
    startStorylet.position = { x: 100, y: 100 };
    startStorylet.pinned = true;
    
    eng.addStorylet(startStorylet);
    
    return eng;
  });

  const [selectedStoryletId, setSelectedStoryletId] = useState(null);

  const handleStoryletMove = (id, position) => {
    const storylet = engine.getStorylet(id);
    if (storylet) {
      storylet.position = position;
      setEngine(engine.clone());
    }
  };

  const handleStoryletUpdate = (updatedStorylet) => {
    const storylet = engine.getStorylet(updatedStorylet.id);
    if (storylet) {
      Object.assign(storylet, updatedStorylet);
      setEngine(engine.clone());
    }
  };

  const handleStoryletDelete = (id) => {
    engine.storylets = engine.storylets.filter(s => s.id !== id);
    setSelectedStoryletId(null);
    setEngine(engine.clone());
  };

  const handleNewStorylet = () => {
    const newStorylet = new Storylet(
      `storylet_${Date.now()}`,
      'New Storylet',
      'Enter your story content here...',
      [],
      []
    );
    newStorylet.position = { x: 200, y: 200 };
    engine.addStorylet(newStorylet);
    setEngine(engine.clone());
    setSelectedStoryletId(newStorylet.id);
  };

  const handleNewQuality = () => {
    const name = prompt('Quality name:');
    if (name) {
      const quality = new Quality(
        `quality_${Date.now()}`,
        name,
        0,
        'default',
        ''
      );
      engine.addQuality(quality);
      setEngine(engine.clone());
    }
  };

  const handleExportWeb = () => {
    const gameData = engine.exportGame();
    const html = generateStandaloneHTML(gameData);
    
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'game.html';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportJSON = () => {
    const gameData = engine.exportGame();
    const json = JSON.stringify(gameData, null, 2);
    
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'game.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSave = () => {
    const data = engine.toJSON();
    localStorage.setItem('storylet_project', JSON.stringify(data));
    alert('Project saved to browser storage!');
  };

  const handleLoad = () => {
    const data = localStorage.getItem('storylet_project');
    if (data) {
      const newEngine = new StoryletEngine();
      
      // Preserve existing plugin hooks before loading
      newEngine.pluginHooks = {
        beforeBranchExecute: [...engine.pluginHooks.beforeBranchExecute],
        afterBranchExecute: [...engine.pluginHooks.afterBranchExecute],
        beforeStoryletDisplay: [...engine.pluginHooks.beforeStoryletDisplay],
        onQualityChange: [...engine.pluginHooks.onQualityChange]
      };
      
      newEngine.loadFromJSON(JSON.parse(data));
      setEngine(newEngine);
      alert('Project loaded!');
    } else {
      alert('No saved project found.');
    }
  };

  const selectedStorylet = selectedStoryletId ? engine.getStorylet(selectedStoryletId) : null;

  return (
    <div className="app">
      <div className="mode-switcher">
        <button 
          className={mode === 'editor' ? 'active' : ''}
          onClick={() => setMode('editor')}
        >
          Editor
        </button>
        <button 
          className={mode === 'player' ? 'active' : ''}
          onClick={() => setMode('player')}
        >
          Play Test
        </button>
      </div>

      {mode === 'editor' ? (
        <>
          <Toolbar
            onNewStorylet={handleNewStorylet}
            onNewQuality={handleNewQuality}
            onExportWeb={handleExportWeb}
            onExportJSON={handleExportJSON}
            onSave={handleSave}
            onLoad={handleLoad}
          />
          <div className="editor-container">
            <Canvas
              storylets={engine.storylets}
              onStoryletMove={handleStoryletMove}
              onStoryletSelect={setSelectedStoryletId}
              selectedStoryletId={selectedStoryletId}
              onCanvasClick={() => setSelectedStoryletId(null)}
            />
            {selectedStorylet && (
              <EditorPanel
                storylet={selectedStorylet}
                qualities={engine.qualities}
                onUpdate={handleStoryletUpdate}
                onClose={() => setSelectedStoryletId(null)}
                onDelete={handleStoryletDelete}
              />
            )}
          </div>
        </>
      ) : (
        <StoryletPlayer gameData={engine.toJSON()} />
      )}
    </div>
  );
}

function generateStandaloneHTML(gameData) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${gameData.metadata.title}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #f5f5f5; }
    .container { display: flex; height: 100vh; }
    .sidebar { width: 300px; background: white; border-right: 1px solid #ddd; padding: 20px; overflow-y: auto; }
    .main { flex: 1; padding: 40px; overflow-y: auto; }
    h1 { font-size: 32px; margin-bottom: 20px; }
    h2 { font-size: 16px; margin: 20px 0 10px; text-transform: uppercase; color: #666; }
    .quality { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #f0f0f0; }
    .quality-value { font-weight: 600; color: #007bff; }
    .storylet-btn { width: 100%; padding: 10px; margin: 5px 0; background: #f8f9fa; border: 1px solid #ddd; border-radius: 4px; cursor: pointer; text-align: left; }
    .storylet-btn:hover { background: #e9ecef; }
    .storylet-btn.active { background: #007bff; color: white; }
    .content { background: white; padding: 30px; border-radius: 8px; margin-bottom: 30px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
    .content p { font-size: 18px; line-height: 1.6; color: #333; }
    .branch { padding: 15px 20px; margin: 10px 0; background: #007bff; color: white; border: none; border-radius: 6px; font-size: 16px; cursor: pointer; width: 100%; text-align: left; }
    .branch:hover { background: #0056b3; }
    .result { background: #d4edda; padding: 20px; border-radius: 8px; margin: 20px 0; border: 1px solid #c3e6cb; color: #155724; }
  </style>
</head>
<body>
  <div class="container">
    <div class="sidebar">
      <h2>Qualities</h2>
      <div id="qualities"></div>
      <h2>Available Stories</h2>
      <div id="storylets"></div>
    </div>
    <div class="main">
      <div id="content"></div>
    </div>
  </div>

  <script>
    const gameData = ${JSON.stringify(gameData)};
    
    class Quality {
      constructor(data) { Object.assign(this, data); }
      setValue(v) { 
        let val = v;
        if (this.min !== null) val = Math.max(this.min, val);
        if (this.max !== null) val = Math.min(this.max, val);
        this.value = val;
      }
      addValue(v) { this.setValue(this.value + v); }
    }
    
    class Engine {
      constructor(data) {
        this.qualities = data.qualities.map(q => new Quality(q));
        this.storylets = data.storylets;
        this.current = null;
      }
      
      getAvailable() {
        return this.storylets.filter(s => {
          if (s.pinned) return true;
          return s.conditions.every(c => this.evalCondition(c));
        });
      }
      
      evalCondition(c) {
        const q = this.qualities.find(q => q.id === c.qualityId);
        if (!q) return false;
        switch (c.operator) {
          case '>=': return q.value >= c.value;
          case '<=': return q.value <= c.value;
          case '==': return q.value === c.value;
          case '!=': return q.value !== c.value;
          case '>': return q.value > c.value;
          case '<': return q.value < c.value;
          default: return false;
        }
      }
      
      display(id) {
        this.current = this.storylets.find(s => s.id === id);
        return this.current;
      }
      
      execute(branchId) {
        const branch = this.current.branches.find(b => b.id === branchId);
        if (!branch) return null;
        
        branch.effects.forEach(e => {
          const q = this.qualities.find(q => q.id === e.qualityId);
          if (!q) return;
          switch (e.operation) {
            case 'set': q.setValue(e.value); break;
            case 'add': q.addValue(e.value); break;
            case 'subtract': q.addValue(-e.value); break;
            case 'multiply': q.setValue(q.value * e.value); break;
          }
        });
        
        return { text: branch.description, next: branch.linkedStoryletId };
      }
    }
    
    const engine = new Engine(gameData);
    
    function render() {
      document.getElementById('qualities').innerHTML = engine.qualities.map(q => 
        \`<div class="quality"><span>\${q.name}</span><span class="quality-value">\${q.value}</span></div>\`
      ).join('');
      
      const available = engine.getAvailable();
      document.getElementById('storylets').innerHTML = available.map(s =>
        \`<button class="storylet-btn \${engine.current?.id === s.id ? 'active' : ''}" onclick="show('\${s.id}')">\${s.title}</button>\`
      ).join('');
    }
    
    function show(id) {
      const s = engine.display(id);
      document.getElementById('content').innerHTML = \`
        <h1>\${s.title}</h1>
        <div class="content"><p>\${s.content}</p></div>
        <div id="branches">\${s.branches.map(b => 
          \`<button class="branch" onclick="choose('\${b.id}')">\${b.title}</button>\`
        ).join('')}</div>
      \`;
      render();
    }
    
    function choose(branchId) {
      const result = engine.execute(branchId);
      if (result) {
        document.getElementById('branches').innerHTML = \`<div class="result"><p>\${result.text}</p></div>\`;
        setTimeout(() => {
          if (result.next) show(result.next);
          else { 
            engine.current = null;
            document.getElementById('content').innerHTML = '<p style="text-align: center; padding: 50px; color: #666;">Select a story to continue</p>';
            render();
          }
        }, 2000);
      }
      render();
    }
    
    render();
    const first = engine.getAvailable()[0];
    if (first) show(first.id);
  </script>
</body>
</html>`;
}

export default App;
