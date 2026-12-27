import { useState, useEffect } from 'react';
import './EditorPanel.css';

/**
 * EditorPanel - Panel for editing storylet properties, conditions, and branches
 */
export default function EditorPanel({ storylet, qualities, onUpdate, onClose, onDelete }) {
  const [editedStorylet, setEditedStorylet] = useState(storylet);

  useEffect(() => {
    setEditedStorylet(storylet);
  }, [storylet]);

  const handleChange = (field, value) => {
    setEditedStorylet(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    onUpdate(editedStorylet);
  };

  const addCondition = () => {
    const newCondition = {
      qualityId: qualities[0]?.id || '',
      operator: '>=',
      value: 0
    };
    setEditedStorylet(prev => ({
      ...prev,
      conditions: [...(prev.conditions || []), newCondition]
    }));
  };

  const updateCondition = (index, field, value) => {
    setEditedStorylet(prev => ({
      ...prev,
      conditions: prev.conditions.map((c, i) => 
        i === index ? { ...c, [field]: value } : c
      )
    }));
  };

  const removeCondition = (index) => {
    setEditedStorylet(prev => ({
      ...prev,
      conditions: prev.conditions.filter((_, i) => i !== index)
    }));
  };

  const addBranch = () => {
    const newBranch = {
      id: `branch_${Date.now()}`,
      title: 'New Choice',
      description: '',
      conditions: [],
      effects: [],
      linkedStoryletId: null
    };
    setEditedStorylet(prev => ({
      ...prev,
      branches: [...(prev.branches || []), newBranch]
    }));
  };

  const updateBranch = (index, field, value) => {
    setEditedStorylet(prev => ({
      ...prev,
      branches: prev.branches.map((b, i) => 
        i === index ? { ...b, [field]: value } : b
      )
    }));
  };

  const removeBranch = (index) => {
    setEditedStorylet(prev => ({
      ...prev,
      branches: prev.branches.filter((_, i) => i !== index)
    }));
  };

  const addEffect = (branchIndex) => {
    const newEffect = {
      qualityId: qualities[0]?.id || '',
      operation: 'set',
      value: 0
    };
    setEditedStorylet(prev => ({
      ...prev,
      branches: prev.branches.map((b, i) => 
        i === branchIndex ? { ...b, effects: [...(b.effects || []), newEffect] } : b
      )
    }));
  };

  const updateEffect = (branchIndex, effectIndex, field, value) => {
    setEditedStorylet(prev => ({
      ...prev,
      branches: prev.branches.map((b, i) => 
        i === branchIndex ? {
          ...b,
          effects: b.effects.map((e, j) => 
            j === effectIndex ? { ...e, [field]: value } : e
          )
        } : b
      )
    }));
  };

  const removeEffect = (branchIndex, effectIndex) => {
    setEditedStorylet(prev => ({
      ...prev,
      branches: prev.branches.map((b, i) => 
        i === branchIndex ? {
          ...b,
          effects: b.effects.filter((_, j) => j !== effectIndex)
        } : b
      )
    }));
  };

  if (!editedStorylet) return null;

  return (
    <div className="editor-panel">
      <div className="panel-header">
        <h2>Edit Storylet</h2>
        <button className="close-btn" onClick={onClose}>×</button>
      </div>

      <div className="panel-content">
        <div className="form-group">
          <label>Title</label>
          <input
            type="text"
            value={editedStorylet.title}
            onChange={(e) => handleChange('title', e.target.value)}
            placeholder="Storylet title"
          />
        </div>

        <div className="form-group">
          <label>Content</label>
          <textarea
            value={editedStorylet.content}
            onChange={(e) => handleChange('content', e.target.value)}
            placeholder="The main text that appears when this storylet is displayed"
            rows={4}
          />
        </div>

        <div className="form-group checkbox">
          <label>
            <input
              type="checkbox"
              checked={editedStorylet.pinned}
              onChange={(e) => handleChange('pinned', e.target.checked)}
            />
            Pinned (always available)
          </label>
        </div>

        <div className="section">
          <h3>Conditions (Requirements)</h3>
          {editedStorylet.conditions?.map((condition, index) => (
            <div key={index} className="condition-item">
              <select
                value={condition.qualityId}
                onChange={(e) => updateCondition(index, 'qualityId', e.target.value)}
              >
                {qualities.map(q => (
                  <option key={q.id} value={q.id}>{q.name}</option>
                ))}
              </select>
              <select
                value={condition.operator}
                onChange={(e) => updateCondition(index, 'operator', e.target.value)}
              >
                <option value=">=">&gt;=</option>
                <option value="<=">&lt;=</option>
                <option value="==">=</option>
                <option value="!=">!=</option>
                <option value=">">&gt;</option>
                <option value="<">&lt;</option>
              </select>
              <input
                type="number"
                value={condition.value}
                onChange={(e) => updateCondition(index, 'value', parseInt(e.target.value))}
              />
              <button onClick={() => removeCondition(index)}>Remove</button>
            </div>
          ))}
          <button className="add-btn" onClick={addCondition}>+ Add Condition</button>
        </div>

        <div className="section">
          <h3>Branches (Choices)</h3>
          {editedStorylet.branches?.map((branch, branchIndex) => (
            <div key={branch.id} className="branch-item">
              <div className="branch-header">
                <input
                  type="text"
                  value={branch.title}
                  onChange={(e) => updateBranch(branchIndex, 'title', e.target.value)}
                  placeholder="Choice text"
                />
                <button onClick={() => removeBranch(branchIndex)}>Remove</button>
              </div>
              <textarea
                value={branch.description}
                onChange={(e) => updateBranch(branchIndex, 'description', e.target.value)}
                placeholder="Result text"
                rows={2}
              />
              
              <div className="effects-list">
                <label>Effects:</label>
                {branch.effects?.map((effect, effectIndex) => (
                  <div key={effectIndex} className="effect-item">
                    <select
                      value={effect.qualityId}
                      onChange={(e) => updateEffect(branchIndex, effectIndex, 'qualityId', e.target.value)}
                    >
                      {qualities.map(q => (
                        <option key={q.id} value={q.id}>{q.name}</option>
                      ))}
                    </select>
                    <select
                      value={effect.operation}
                      onChange={(e) => updateEffect(branchIndex, effectIndex, 'operation', e.target.value)}
                    >
                      <option value="set">Set</option>
                      <option value="add">Add</option>
                      <option value="subtract">Subtract</option>
                    </select>
                    <input
                      type="number"
                      value={effect.value}
                      onChange={(e) => updateEffect(branchIndex, effectIndex, 'value', parseInt(e.target.value))}
                    />
                    <button onClick={() => removeEffect(branchIndex, effectIndex)}>×</button>
                  </div>
                ))}
                <button className="small-btn" onClick={() => addEffect(branchIndex)}>+ Effect</button>
              </div>
            </div>
          ))}
          <button className="add-btn" onClick={addBranch}>+ Add Branch</button>
        </div>
      </div>

      <div className="panel-footer">
        <button className="delete-btn" onClick={() => onDelete(editedStorylet.id)}>Delete Storylet</button>
        <button className="save-btn" onClick={handleSave}>Save Changes</button>
      </div>
    </div>
  );
}
