import { Player } from '../models/Player.js';
import readline from 'readline';
import { Timer } from '../utils/Timer.js';

export function solveCommand(player: Player, timer: Timer, callback: () => void) {
  const currentRoom = player.currentRoom;
  const unsolvedPuzzle = currentRoom.puzzles.find(p => !p.isSolved);

  if (!unsolvedPuzzle) {
    console.log("🎉 There are no unsolved puzzles in this room.");
    callback();
    return;
  }

  if (timer.isExpired()) {
    console.log("⏱️ Time's up! Game over.");
    process.exit();
  }

  console.log(`🧩 Puzzle: ${unsolvedPuzzle.name}`);

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  rl.question("❓ Enter your answer: ", (answer: string) => {
    const success = unsolvedPuzzle.attemptSolve(answer);

    if (success) {
      player.solvedPuzzles.push(unsolvedPuzzle);

      player.currentRoom.adjacentRooms.forEach(room => {
        if (room.isLocked) {
          room.isLocked = false;
          console.log(`🚪 The room "${room.name}" is now unlocked!`);
        }
      });
    }

   
    console.log(`⏳ Time remaining: ${timer.getTimeRemaining()}`);

    rl.close();
    callback(); 
  });
  
}

