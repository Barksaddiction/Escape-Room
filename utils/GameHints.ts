// src/utils/GameHints.ts
import { GameLogger } from './GameLogger';

export class GameHints {
  private static hints: Record<string, string> = {
    stuck: "Try examining your surroundings with 'look' command",
    inventory: "Check your inventory with 'inventory' command",
    puzzles: "Solve puzzles with 'solve [puzzle-name]' command",
    movement: "Move between rooms with 'move [room-name]'",
    escape: "When all puzzles are solved, use 'escape [code]' to win",
    locked: "Look for keys or items to unlock doors"
  };

  static showHint(context: string): void {
    const logger = GameLogger.getInstance();
    if (this.hints[context]) {
      logger.log(`💡 Hint: ${this.hints[context]}`);
    } else {
      logger.log("💡 Try exploring different commands or examining your surroundings");
    }
  }

  static addCustomHint(context: string, hint: string): void {
    this.hints[context] = hint;
  }
}