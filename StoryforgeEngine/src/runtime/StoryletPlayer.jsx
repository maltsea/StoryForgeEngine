import { useState, useEffect } from 'react';
import { StoryletEngine } from '../engine/StoryletEngine.js';
import { Quality } from '../engine/Quality.js';
import { Storylet } from '../engine/Storylet.js';
import './StoryletPlayer.css';

/**
 * StoryletPlayer - Runtime player for playing storylet games
 */
export default function StoryletPlayer({ gameData }) {
  const [engine] = useState(() => {
    const eng = new StoryletEngine();
    eng.loadFromJSON(gameData);
    return eng;
  });

  const [currentDisplay, setCurrentDisplay] = useState(null);
  const [availableStorylets, setAvailableStorylets] = useState([]);
  const [resultText, setResultText] = useState('');

  useEffect(() => {
    refreshAvailableStorylets();
  }, []);

  const refreshAvailableStorylets = () => {
    const available = engine.getAvailableStorylets();
    setAvailableStorylets(available);
    
    if (available.length > 0 && !currentDisplay) {
      selectStorylet(available[0].id);
    }
  };

  const selectStorylet = (storyletId) => {
    const display = engine.displayStorylet(storyletId);
    setCurrentDisplay(display);
    setResultText('');
  };

  const executeBranch = (branchId) => {
    const result = engine.executeBranch(currentDisplay.storylet.id, branchId);
    
    if (result) {
      setResultText(result.text);
      
      setTimeout(() => {
        if (result.linkedStoryletId) {
          selectStorylet(result.linkedStoryletId);
        } else {
          setCurrentDisplay(null);
          refreshAvailableStorylets();
        }
      }, 2000);
    }
  };

  return (
    <div className="storylet-player">
      <div className="player-sidebar">
        <h2>Qualities</h2>
        <div className="qualities-list">
          {engine.qualities.map(quality => (
            <div key={quality.id} className="quality-item">
              <span className="quality-name">{quality.name}</span>
              <span className="quality-value">{quality.value}</span>
            </div>
          ))}
        </div>

        <h2>Available Stories</h2>
        <div className="storylets-list">
          {availableStorylets.map(storylet => (
            <button
              key={storylet.id}
              className={currentDisplay?.storylet.id === storylet.id ? 'active' : ''}
              onClick={() => selectStorylet(storylet.id)}
            >
              {storylet.title}
            </button>
          ))}
        </div>
      </div>

      <div className="player-main">
        {currentDisplay ? (
          <>
            <h1>{currentDisplay.storylet.title}</h1>
            <div className="storylet-content">
              <p>{currentDisplay.storylet.content}</p>
            </div>

            {resultText && (
              <div className="result-text">
                <p>{resultText}</p>
              </div>
            )}

            {!resultText && (
              <div className="branches">
                {currentDisplay.availableBranches.map(branch => (
                  <button
                    key={branch.id}
                    className="branch-button"
                    onClick={() => executeBranch(branch.id)}
                  >
                    {branch.title}
                  </button>
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="no-storylet">
            <p>Select a story from the sidebar to begin.</p>
          </div>
        )}
      </div>
    </div>
  );
}
