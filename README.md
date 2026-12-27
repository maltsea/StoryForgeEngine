# StoryForge Engine - Interactive Fiction Game Framework

A powerful, extensible game engine for creating multimedia text-based games using the **storylet system** (inspired by StoryNexus and Fallen London). Features a visual drag-and-drop editor similar to Twine 2, with the ability to export games to web or package them as desktop applications.

![StoryForge Engine](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

[important committ](https://github.com/maltsea/StoryForgeEngine/commit/c8f01eee36bb6ae9bbddb8fd974545f690fa645e3f281810da19a2039c176290)

## Features

### Quality-Based Narrative (Storylet System)
- **Qualities**: Variables representing player stats, inventory, progress, and world state
- **Storylets**: Self-contained story moments that become available based on conditions
- **Dynamic Story Flow**: Content appears based on player choices and game state
- **Complex Branching**: Support for conditional requirements and multiple outcomes

### Visual Editor
- **Drag & Drop Interface**: Position storylets visually on an infinite canvas
- **Pan & Zoom**: Navigate large story graphs easily (Shift+drag to pan, scroll to zoom)
- **Visual Connections**: See how your story flows between storylets
- **Live Editing**: Edit storylet properties, conditions, and effects in real-time
- **Play Testing**: Test your game instantly without leaving the editor

### Export Options
1. **Web Export**: Single HTML file with your complete game (no dependencies!)
2. **JSON Export**: Portable project format for sharing and version control
3. **Desktop Packaging**: Build standalone .exe files using Tauri (lightweight, ~3-10MB)

### Plugin System
- Event-driven architecture with customizable hooks
- Easy to extend with custom functionality
- Example plugins included (achievement tracking, analytics)

## Installation

Things you need:

- Powershell 7 or newer
- Git
- Node version manager (nvm, windows-nvm, etc.)
- Node.js

You can get Powershell 7 from the Microsoft website or from GitHub directly. It is cross platform :)
You can get Git from the git-scm website. I also recommend getting a GUI for it but you can do that later.
You need (for the easiest way) nvm in order to install npm (and node.js, since it's required for npm.) For Windows, use windows-nvm from GitHub, Cygwin, or WSL. I used the former. 
Make sure to run `nvm install lts`
This is node.js! Important!
 blah de blah finish this later.

You can now view the nvm environment details with `nvm env`

If you want to set it and forget it, run this after you have installed nvm:

```bash
# Tells you if somethings wrong with your config
nvm doctor

# Autofixes it for you :)
nvm doctor --autofix
```

Everytime you run nvm env you will see a tip for running doctor and autofix, feel free to ignore this after the first time. If you want a more hands on config, the nvm documentation can walk you through it.

DO NOT INSTALL NVM VIA ADMINISTRATOR UNLESS YOU KNOW WHAT YOU'RE DOING :)

```bash
# Just installs npm
npm install -g npm

# Check node and npm version respectfully
node -v
npm -v

# Check the health of your npm. Also tells you what you need to have all green checks.
npm doctor

# Start the development server
npm run dev
```

Open your browser to `http://localhost:5000` to see the editor!

### Creating Your First Game

1. **Add Qualities** (game variables)
   - Click "+ New Quality" in the toolbar
   - Define player stats, inventory items, progress markers

2. **Create Storylets** (story nodes)
   - Click "+ New Storylet" to add a new story moment
   - Drag it to position on the canvas
   - Click to select and edit its properties

3. **Add Conditions** (requirements)
   - Set when a storylet should appear
   - Example: "Only show if Courage >= 5"

4. **Create Branches** (player choices)
   - Add choices that players can make
   - Define effects (how choices change the game state)
   - Link to other storylets to create story flow

5. **Test Your Game**
   - Click "Play Test" to switch to player mode
   - Try making choices and see how your story unfolds

6. **Export**
   - "Export to Web" → Standalone HTML file
   - "Export JSON" → Save/share your project

## Understanding the Storylet System

### What is a Storylet?

A **storylet** is a self-contained piece of narrative content that:
- Has **requirements** (conditions) for when it should appear
- Presents the player with **choices** (branches)
- Each choice can modify **game state** (qualities)
- Can link to other storylets to continue the story

### Example Flow

```
Player Stats:
- Courage: 0
- Gold: 10

Storylet: "Cave Entrance" (always available)
├─ Branch: "Enter bravely"
│  └─ Effect: Courage +5
│  └─ Leads to: "Inside Cave"
└─ Branch: "Buy torch (10 gold)"
   └─ Requirement: Gold >= 10
   └─ Effect: Gold -10, Has Torch = 1

Storylet: "Inside Cave" (requires: entered cave)
├─ Branch: "Use torch" (requires: Has Torch = 1)
│  └─ Leads to: "Treasure Room"
└─ Branch: "Continue in darkness"
   └─ Skill check: Courage >= 5
```

### Why Storylets?

Unlike traditional branching narratives that grow exponentially, storylets:
- ✅ **Scale better** - Content is modular and reusable
- ✅ **More flexible** - Players can access any content they qualify for
- ✅ **Emergent gameplay** - Complex states arise from simple rules
- ✅ **Easier to maintain** - Changes don't cascade through the entire story

## Building Desktop Applications

### Using Tauri (Recommended - Lightweight)

```bash
# Build for desktop
npm run tauri build

# Your .exe will be in src-tauri/target/release/
```

Tauri builds are **extremely lightweight** (~3-10 MB) compared to Electron (~80-150 MB) because they use the system's native webview instead of bundling Chromium.

### Platform Support
- ✅ Windows (.exe)
- ✅ macOS (.app, .dmg)
- ✅ Linux (.deb, .AppImage)

## Customization & Plugins

### Creating a Plugin

Plugins are registered directly with the engine using the `registerHook` method:

```javascript
// Example: Track player choices
const choiceLogger = ({ storylet, branch, result }) => {
  console.log(`Player chose: ${branch.title}`);
};

// Register the plugin hook
engine.registerHook('afterBranchExecute', choiceLogger);

// Example: Achievement system
const achievementTracker = ({ quality, action }) => {
  if (action === 'update' && quality.id === 'gold' && quality.value >= 100) {
    console.log('🏆 Achievement Unlocked: Wealthy!');
  }
};

engine.registerHook('onQualityChange', achievementTracker);
```

### Available Hooks
- `beforeBranchExecute` - Before a choice is made
- `afterBranchExecute` - After a choice is made
- `beforeStoryletDisplay` - Before showing a storylet
- `onQualityChange` - When any quality changes

**Note:** Plugin hooks are automatically preserved across all editor actions and project saves/loads.

## Project Structure

```
src/
├── engine/              # Core storylet engine
│   ├── Quality.js       # Game state variables
│   ├── Condition.js     # Requirements/prerequisites
│   ├── Effect.js        # State modifications
│   ├── Branch.js        # Player choices
│   ├── Storylet.js      # Story content nodes
│   └── StoryletEngine.js # Main engine orchestration
├── editor/              # Visual editor components
│   ├── Canvas.jsx       # Drag-and-drop canvas
│   ├── StoryletNode.jsx # Visual story nodes
│   ├── EditorPanel.jsx  # Property editing panel
│   └── Toolbar.jsx      # Editor toolbar
├── runtime/             # Game player
│   └── StoryletPlayer.jsx
├── plugins/             # Plugin system
│   └── PluginManager.js
└── examples/            # Example games
```

## Use Cases

This engine is perfect for:
- **Interactive Fiction** - Choice-driven narratives
- **RPG Systems** - Stat-based story progression
- **Educational Games** - Learning through exploration
- **Branching Scenarios** - Training simulations
- **Mystery Games** - Investigation-based gameplay
- **World Simulation** - Emergent storytelling

## Tips & Best Practices

1. **Start Small**: Begin with a few storylets and expand gradually
2. **Use Qualities Wisely**: Group related qualities by category
3. **Pin Important Storylets**: Use the "pinned" flag for hub locations
4. **Test Frequently**: Use Play Test mode to catch logical errors
5. **Save Often**: Use "Save Project" to avoid losing work
6. **Export Backups**: Regularly export JSON for version control

## License

MIT License - Feel free to use this for personal or commercial projects!

## Acknowledgments

- Inspired by **StoryNexus** (Failbetter Games)
- Visual editor influenced by **Twine 2**
- Uses the **Quality-Based Narrative** (QBN) approach

---
