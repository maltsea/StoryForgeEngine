import { Condition } from './Condition.js';
import { Effect } from './Effect.js';

/**
 * Branch - Represents a choice within a storylet
 */
export class Branch {
  constructor(id, title, description = '', conditions = [], effects = []) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.conditions = conditions; // Array of Condition objects
    this.effects = effects; // Array of Effect objects
    this.linkedStoryletId = null; // ID of storylet to show next
    this.challengeQualityId = null; // Quality used for skill check
    this.challengeDifficulty = null; // Target value for skill check
    this.successText = '';
    this.failureText = '';
  }

  isAvailable(qualities) {
    return this.conditions.every(condition => condition.evaluate(qualities));
  }

  isVisible(qualities) {
    // Branches can be locked (visible but unavailable) or hidden
    // For now, all branches are visible
    return true;
  }

  execute(qualities) {
    // Apply all effects
    this.effects.forEach(effect => effect.apply(qualities));
    
    // If there's a challenge, perform it
    if (this.challengeQualityId && this.challengeDifficulty !== null) {
      const quality = qualities.find(q => q.id === this.challengeQualityId);
      const success = quality && quality.value >= this.challengeDifficulty;
      return {
        success,
        text: success ? this.successText : this.failureText,
        linkedStoryletId: this.linkedStoryletId
      };
    }

    return {
      success: true,
      text: this.description,
      linkedStoryletId: this.linkedStoryletId
    };
  }

  toJSON() {
    return {
      id: this.id,
      title: this.title,
      description: this.description,
      conditions: this.conditions.map(c => c.toJSON()),
      effects: this.effects.map(e => e.toJSON()),
      linkedStoryletId: this.linkedStoryletId,
      challengeQualityId: this.challengeQualityId,
      challengeDifficulty: this.challengeDifficulty,
      successText: this.successText,
      failureText: this.failureText
    };
  }

  static fromJSON(data) {
    const branch = new Branch(
      data.id,
      data.title,
      data.description,
      data.conditions.map(c => Condition.fromJSON(c)),
      data.effects.map(e => Effect.fromJSON(e))
    );
    branch.linkedStoryletId = data.linkedStoryletId;
    branch.challengeQualityId = data.challengeQualityId;
    branch.challengeDifficulty = data.challengeDifficulty;
    branch.successText = data.successText;
    branch.failureText = data.failureText;
    return branch;
  }
}
