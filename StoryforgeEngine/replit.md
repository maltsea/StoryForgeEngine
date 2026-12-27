# Storylet Engine - Game Development Framework

## Overview
A multimedia text-based game engine framework utilizing the storylet concept (inspired by StoryNexus). Features a drag-and-drop visual editor similar to Twine 2, with support for exporting to web or packaging as desktop applications.

## Project Structure
```
src/
├── engine/          # Core storylet engine
│   ├── Quality.js            # Game state variables
│   ├── Condition.js          # Requirements/conditions
│   ├── Effect.js             # State changes
│   ├── Branch.js             # Player choices
│   ├── Storylet.js           # Story nodes
│   └── StoryletEngine.js     # Main engine
├── editor/          # Visual editor components
│   ├── Canvas.jsx            # Drag-and-drop canvas
│   ├── StoryletNode.jsx      # Visual story nodes
│   ├── ConnectionLines.jsx   # Node connections
│   ├── EditorPanel.jsx       # Property editor
│   └── Toolbar.jsx           # Editor toolbar
├── runtime/         # Game player
│   └── StoryletPlayer.jsx    # Runtime for playing games
├── plugins/         # Plugin system
│   ├── PluginManager.js      # Plugin manager
│   └── examples/             # Example plugins
└── App.jsx          # Main application

```

## Architecture Notes

### Plugin System
The engine includes a built-in plugin/hook system. Plugins are registered directly via `engine.registerHook(hookName, callback)`. Plugin hooks are automatically preserved across all state changes including:
- Drag/drop operations
- Storylet edits
- Quality changes
- Project save/load operations

The clone() method in StoryletEngine ensures all registered hooks are copied to new engine instances.

## Key Features

### 1. Storylet System (Quality-Based Narrative)
- **Qualities**: Variables representing game state (stats, inventory, progress, location)
- **Storylets**: Discrete narrative pieces with requirements and outcomes
- **Conditions**: Requirements for storylets/branches to be available
- **Effects**: Changes to qualities when branches are selected
- **Branches**: Player choices within storylets

### 2. Visual Editor
- Drag-and-drop interface for creating story nodes
- Pan and zoom canvas (shift+drag to pan, scroll to zoom)
- Visual connections between storylets
- Property editor panel for detailed editing

### 3. Export Options
- **Web Export**: Single HTML file with embedded game
- **JSON Export**: Project data for sharing/backup
- **Desktop Packaging**: Planned Tauri integration for .exe generation

### 4. Plugin System
- Hook-based architecture
- Example hooks: beforeBranchExecute, afterBranchExecute, onQualityChange
- Easy to create custom plugins

## How to Use

### Creating a Game
1. Click "+ New Storylet" to add story nodes
2. Drag nodes to position them on the canvas
3. Click a node to open the editor panel
4. Add conditions (requirements for the storylet to appear)
5. Add branches (player choices)
6. Add effects to branches (how choices affect the game state)

### Testing Your Game
1. Click "Play Test" button to switch to player mode
2. Select available storylets from the sidebar
3. Make choices and see how qualities change

### Exporting
- **Export to Web**: Creates a standalone HTML file
- **Export JSON**: Saves project data
- **Save Project**: Stores in browser localStorage
- **Load Project**: Restores from localStorage

## Development

### Running the Editor
```bash
npm install
npm run dev
```

### Creating Custom Plugins
```javascript
const myPlugin = {
  name: 'my-plugin',
  hooks: {
    afterBranchExecute: ({ storylet, branch, result }) => {
      // Your custom logic
    }
  },
  onRegister: (engine) => {
    // Initialization code
  }
};
```

## Technologies Used
- React + Vite
- Vanilla JavaScript for engine
- CSS for styling
- Tauri (planned for desktop builds)

## Customization
The source code is organized and well-commented for easy modification. Key extension points:
- Add new Quality types in `Quality.js`
- Create custom Condition operators in `Condition.js`
- Extend the plugin system in `PluginManager.js`
- Customize the visual editor UI in `editor/` components

## Future Enhancements
- Tauri integration for desktop packaging
- More plugin examples (save/load, achievements, analytics)
- Advanced storylet features (time-delayed events, random outcomes)
- Rich text editor for story content
- Media support (images, sound)
- Collaborative editing
