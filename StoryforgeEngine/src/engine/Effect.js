/**
 * Effect - Represents a change to game state when a branch is selected
 */
export class Effect {
  constructor(qualityId, operation = 'set', value = 0) {
    this.qualityId = qualityId;
    this.operation = operation; // 'set', 'add', 'subtract', 'multiply'
    this.value = value;
  }

  apply(qualities) {
    const quality = qualities.find(q => q.id === this.qualityId);
    if (!quality) return;

    switch (this.operation) {
      case 'set':
        quality.setValue(this.value);
        break;
      case 'add':
        quality.addValue(this.value);
        break;
      case 'subtract':
        quality.addValue(-this.value);
        break;
      case 'multiply':
        quality.setValue(quality.value * this.value);
        break;
    }
  }

  toJSON() {
    return {
      qualityId: this.qualityId,
      operation: this.operation,
      value: this.value
    };
  }

  static fromJSON(data) {
    return new Effect(data.qualityId, data.operation, data.value);
  }
}
