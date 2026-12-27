import { Quality } from './Quality.js';
import { Storylet } from './Storylet.js';

/**
 * StoryletEngine - Main engine for managing storylets and game state
 */
export class StoryletEngine {
  constructor() {
    this.qualities = []; // Array of Quality objects
    this.storylets = []; // Array of Storylet objects
    this.currentStoryletId = null;
    this.history = []; // History of played storylets
    this.pluginHooks = {
      beforeBranchExecute: [],
      afterBranchExecute: [],
      beforeStoryletDisplay: [],
      onQualityChange: []
    };
  }

  // Quality management
  addQuality(quality) {
    this.qualities.push(quality);
    this.triggerHook('onQualityChange', { quality, action: 'add' });
  }

  getQuality(id) {
    return this.qualities.find(q => q.id === id);
  }

  updateQuality(id, value) {
    const quality = this.getQuality(id);
    if (quality) {
      quality.setValue(value);
      this.triggerHook('onQualityChange', { quality, action: 'update' });
    }
  }

  // Storylet management
  addStorylet(storylet) {
    this.storylets.push(storylet);
  }

  getStorylet(id) {
    return this.storylets.find(s => s.id === id);
  }

  getAvailableStorylets() {
    return this.storylets.filter(storylet => storylet.isAvailable(this.qualities));
  }

  // Game flow
  displayStorylet(storyletId) {
    const storylet = this.getStorylet(storyletId);
    if (!storylet) return null;

    this.currentStoryletId = storyletId;
    this.triggerHook('beforeStoryletDisplay', { storylet });

    return {
      storylet,
      availableBranches: storylet.getAvailableBranches(this.qualities)
    };
  }

  executeBranch(storyletId, branchId) {
    const storylet = this.getStorylet(storyletId);
    if (!storylet) return null;

    const branch = storylet.branches.find(b => b.id === branchId);
    if (!branch || !branch.isAvailable(this.qualities)) return null;

    this.triggerHook('beforeBranchExecute', { storylet, branch });

    const result = branch.execute(this.qualities);
    
    this.history.push({
      storyletId,
      branchId,
      timestamp: Date.now()
    });

    this.triggerHook('afterBranchExecute', { storylet, branch, result });

    return result;
  }

  // Plugin system
  registerHook(hookName, callback) {
    if (this.pluginHooks[hookName]) {
      this.pluginHooks[hookName].push(callback);
    }
  }

  triggerHook(hookName, data) {
    if (this.pluginHooks[hookName]) {
      this.pluginHooks[hookName].forEach(callback => callback(data));
    }
  }

  // Save/Load
  toJSON() {
    return {
      qualities: this.qualities.map(q => q.toJSON()),
      storylets: this.storylets.map(s => s.toJSON()),
      currentStoryletId: this.currentStoryletId,
      history: this.history
    };
  }

  loadFromJSON(data) {
    this.qualities = data.qualities.map(q => Quality.fromJSON(q));
    this.storylets = data.storylets.map(s => Storylet.fromJSON(s));
    this.currentStoryletId = data.currentStoryletId;
    this.history = data.history || [];
  }

  // Export for runtime
  exportGame() {
    return {
      qualities: this.qualities.map(q => q.toJSON()),
      storylets: this.storylets.map(s => s.toJSON()),
      metadata: {
        title: 'Untitled Game',
        author: '',
        version: '1.0.0',
        created: Date.now()
      }
    };
  }

  // Clone the engine with all state preserved including plugin hooks
  clone() {
    const newEngine = new StoryletEngine();
    newEngine.qualities = this.qualities;
    newEngine.storylets = this.storylets;
    newEngine.currentStoryletId = this.currentStoryletId;
    newEngine.history = this.history;
    
    // Preserve plugin hooks
    newEngine.pluginHooks = {
      beforeBranchExecute: [...this.pluginHooks.beforeBranchExecute],
      afterBranchExecute: [...this.pluginHooks.afterBranchExecute],
      beforeStoryletDisplay: [...this.pluginHooks.beforeStoryletDisplay],
      onQualityChange: [...this.pluginHooks.onQualityChange]
    };
    
    return newEngine;
  }
}
