/**
 * Quality - Represents a game state variable (stats, inventory, progress, etc.)
 * Qualities are the foundation of the storylet system
 */
export class Quality {
  constructor(id, name, value = 0, category = 'default', description = '') {
    this.id = id;
    this.name = name;
    this.value = value;
    this.category = category;
    this.description = description;
    this.min = null;
    this.max = null;
  }

  setValue(value) {
    let newValue = value;
    if (this.min !== null) newValue = Math.max(this.min, newValue);
    if (this.max !== null) newValue = Math.min(this.max, newValue);
    this.value = newValue;
  }

  addValue(amount) {
    this.setValue(this.value + amount);
  }

  setRange(min, max) {
    this.min = min;
    this.max = max;
    this.setValue(this.value); // Re-validate current value
  }

  toJSON() {
    return {
      id: this.id,
      name: this.name,
      value: this.value,
      category: this.category,
      description: this.description,
      min: this.min,
      max: this.max
    };
  }

  static fromJSON(data) {
    const quality = new Quality(data.id, data.name, data.value, data.category, data.description);
    quality.min = data.min;
    quality.max = data.max;
    return quality;
  }
}
