import { Player } from '../models/Player';

export function hintCommand(player: Player): void {
  const currentRoom = player.currentRoom;
  if (currentRoom.puzzles.length === 0) {
    console.log("🧩 There is no puzzle in this room.");
    return;
  }

  currentRoom.puzzles.forEach(puzzle => {
    if (!puzzle.isSolved) {
      puzzle.showHint();
    } else {
      console.log(`✅ Puzzle "${puzzle.name}" is already solved.`);
    }
  });
}
 