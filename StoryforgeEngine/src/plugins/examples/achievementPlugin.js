/**
 * Example Achievement Plugin
 * Tracks when specific qualities reach certain values and logs achievements
 * 
 * Usage:
 * import { achievementPlugin } from './plugins/examples/achievementPlugin';
 * engine.registerHook('onQualityChange', achievementPlugin.onQualityChange);
 */

const achievements = [];

export const achievementPlugin = {
  name: 'achievement-tracker',
  
  // Hook function to register with the engine
  onQualityChange: ({ quality, action }) => {
    if (action === 'update') {
      if (quality.id === 'courage' && quality.value >= 10) {
        if (!achievements.includes('brave_soul')) {
          achievements.push('brave_soul');
          console.log('🏆 Achievement Unlocked: Brave Soul!');
        }
      }
      
      if (quality.id === 'gold' && quality.value >= 100) {
        if (!achievements.includes('wealthy')) {
          achievements.push('wealthy');
          console.log('🏆 Achievement Unlocked: Wealthy!');
        }
      }
    }
  }
};
