import { StoryletEngine } from '../engine/StoryletEngine';
import { Quality } from '../engine/Quality';
import { Storylet } from '../engine/Storylet';
import { Branch } from '../engine/Branch';
import { Condition } from '../engine/Condition';
import { Effect } from '../engine/Effect';

/**
 * Example game demonstrating the storylet system
 * A simple adventure about exploring a mysterious cave
 */
export function createExampleGame() {
  const engine = new StoryletEngine();

  const health = new Quality('health', 'Health', 100, 'stats', 'Your health points');
  health.setRange(0, 100);
  const courage = new Quality('courage', 'Courage', 0, 'stats', 'Your bravery level');
  const gold = new Quality('gold', 'Gold', 10, 'inventory', 'Gold coins');
  const hasTorch = new Quality('hasTorch', 'Has Torch', 0, 'inventory', 'Do you have a torch?');
  const caveExplored = new Quality('caveExplored', 'Cave Explored', 0, 'progress', 'Have you explored the cave?');

  engine.addQuality(health);
  engine.addQuality(courage);
  engine.addQuality(gold);
  engine.addQuality(hasTorch);
  engine.addQuality(caveExplored);

  const start = new Storylet(
    'start',
    'The Cave Entrance',
    'You stand before a dark cave. Ancient runes are carved into the stone archway. A cold wind blows from within, carrying whispers of forgotten tales.',
    [],
    []
  );
  start.position = { x: 100, y: 100 };
  start.pinned = true;

  const enterBravely = new Branch('enter_bravely', 'Enter the cave bravely', 'You take a deep breath and step into the darkness. Your courage grows!', [], [
    new Effect('courage', 'add', 5),
    new Effect('caveExplored', 'set', 1)
  ]);
  enterBravely.linkedStoryletId = 'inside_cave';

  const buyTorch = new Branch('buy_torch', 'Buy a torch from the merchant (10 gold)', 'You purchase a sturdy torch. The merchant nods approvingly.', [
    new Condition('gold', '>=', 10)
  ], [
    new Effect('gold', 'subtract', 10),
    new Effect('hasTorch', 'set', 1)
  ]);

  const retreat = new Branch('retreat', 'This looks too dangerous, retreat', 'Perhaps another day...', [], [
    new Effect('courage', 'subtract', 2)
  ]);

  start.branches = [enterBravely, buyTorch, retreat];

  const insideCave = new Storylet(
    'inside_cave',
    'Inside the Cave',
    'The cave is darker than you imagined. You can barely see a few feet ahead.',
    [new Condition('caveExplored', '==', 1)],
    []
  );
  insideCave.position = { x: 350, y: 100 };

  const useTorch = new Branch('use_torch', 'Light your torch', 'The torch illuminates ancient paintings on the walls.', [
    new Condition('hasTorch', '==', 1)
  ], [
    new Effect('courage', 'add', 3)
  ]);
  useTorch.linkedStoryletId = 'treasure_room';

  const continueInDark = new Branch('continue_dark', 'Continue in darkness', 'You stumble forward...', [], []);
  continueInDark.linkedStoryletId = 'dark_passage';
  continueInDark.challengeQualityId = 'courage';
  continueInDark.challengeDifficulty = 5;
  continueInDark.successText = 'Your bravery guides you through the darkness!';
  continueInDark.failureText = 'You trip and hurt yourself in the darkness.';

  insideCave.branches = [useTorch, continueInDark];

  const treasureRoom = new Storylet(
    'treasure_room',
    'The Treasure Room',
    'Your torch reveals a chamber filled with ancient treasures! Gold coins sparkle in the firelight.',
    [new Condition('hasTorch', '==', 1)],
    []
  );
  treasureRoom.position = { x: 600, y: 50 };

  const takeTreasure = new Branch('take_treasure', 'Take the treasure', 'You gather as much gold as you can carry!', [], [
    new Effect('gold', 'add', 100),
    new Effect('courage', 'add', 10)
  ]);

  treasureRoom.branches = [takeTreasure];

  const darkPassage = new Storylet(
    'dark_passage',
    'A Dark Passage',
    'You find yourself in a narrow passage. Strange sounds echo from deeper within.',
    [],
    []
  );
  darkPassage.position = { x: 600, y: 150 };

  const turnBack = new Branch('turn_back', 'Turn back', 'Sometimes discretion is the better part of valor.', [], []);

  darkPassage.branches = [turnBack];

  engine.addStorylet(start);
  engine.addStorylet(insideCave);
  engine.addStorylet(treasureRoom);
  engine.addStorylet(darkPassage);

  return engine;
}
