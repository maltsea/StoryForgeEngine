import { Condition } from './Condition.js';
import { Branch } from './Branch.js';

/**
 * Storylet - A discrete piece of narrative content with prerequisites and outcomes
 */
export class Storylet {
  constructor(id, title, content = '', conditions = [], branches = []) {
    this.id = id;
    this.title = title;
    this.content = content; // The root event text
    this.conditions = conditions; // Array of Condition objects
    this.branches = branches; // Array of Branch objects
    this.deck = 'default'; // Which deck this storylet belongs to
    this.pinned = false; // Always available if true
    this.position = { x: 0, y: 0 }; // Position in visual editor
  }

  isAvailable(qualities) {
    // Pinned storylets are always available
    if (this.pinned) return true;
    
    // Check all conditions
    return this.conditions.every(condition => condition.evaluate(qualities));
  }

  getAvailableBranches(qualities) {
    return this.branches.filter(branch => branch.isAvailable(qualities));
  }

  toJSON() {
    return {
      id: this.id,
      title: this.title,
      content: this.content,
      conditions: this.conditions.map(c => c.toJSON()),
      branches: this.branches.map(b => b.toJSON()),
      deck: this.deck,
      pinned: this.pinned,
      position: this.position
    };
  }

  static fromJSON(data) {
    const storylet = new Storylet(
      data.id,
      data.title,
      data.content,
      data.conditions.map(c => Condition.fromJSON(c)),
      data.branches.map(b => Branch.fromJSON(b))
    );
    storylet.deck = data.deck;
    storylet.pinned = data.pinned;
    storylet.position = data.position;
    return storylet;
  }
}
