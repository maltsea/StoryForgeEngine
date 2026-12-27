/**
 * Condition - Represents a requirement that must be met for a storylet or branch to be available
 */
export class Condition {
  constructor(qualityId, operator = '>=', value = 0) {
    this.qualityId = qualityId;
    this.operator = operator; // '>=', '<=', '==', '!=', '>', '<'
    this.value = value;
  }

  evaluate(qualities) {
    const quality = qualities.find(q => q.id === this.qualityId);
    if (!quality) return false;

    switch (this.operator) {
      case '>=': return quality.value >= this.value;
      case '<=': return quality.value <= this.value;
      case '==': return quality.value === this.value;
      case '!=': return quality.value !== this.value;
      case '>': return quality.value > this.value;
      case '<': return quality.value < this.value;
      default: return false;
    }
  }

  toJSON() {
    return {
      qualityId: this.qualityId,
      operator: this.operator,
      value: this.value
    };
  }

  static fromJSON(data) {
    return new Condition(data.qualityId, data.operator, data.value);
  }
}
