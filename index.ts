import readline from 'readline';
import { Player } from './models/Player';
import { Room } from './models/Room';
import { GameLogger } from './utils/GameLogger';
import { EnhancedTimer } from './utils/EnhancedTimer';
import { PuzzleSystem } from './models/PuzzleSystem';
import { EscapeSystem } from './models/EscapeSystem';
import {}

// Initialize game systems
const logger = GameLogger.getInstance();
const player = new Player("Adventurer", room.entrance);
const timer = new EnhancedTimer(60); // 60 minutes to escape
const puzzleSystem = new PuzzleSystem();
const escapeSystem = new EscapeSystem("freedom");

// Add all puzzles to the system
Object.values(Rooms).forEach(room => {
  room.puzzles.forEach(puzzle => {
    puzzleSystem.addPuzzle(puzzle);
  });
});

logger.success("🔥 ESCAPE ROOM CONSOLE 🔥");
logger.log("You have 60 minutes to solve all puzzles and escape!");
logger.log("Type 'help' for available commands");

// Command system
const commands: Record<string, (args?: string[]) => void> = {
  look: () => {
    logger.log(player.currentRoom.getRoomInfo());
    
    const unsolvedPuzzles = puzzleSystem.getUnsolvedPuzzles();
    if (unsolvedPuzzles.length > 0) {
      logger.log("💡 Puzzles in this room:");
      unsolvedPuzzles.forEach(puzzle => {
        logger.log(`- ${puzzle.name}: ${puzzle.description}`);
      });
    }
  },

  move: (args) => {
    if (!args || args.length === 0) {
      logger.error("Specify a room name (e.g. 'move Library')");
      return;
    }

    const roomName = args.join(' ');
    const result = player.moveToRoom(roomName);
    
    if (typeof result === 'string') {
      logger.error(result);
      return;
    }
    
    logger.success(`Moved to: ${player.currentRoom.name}`);
    commands.look?.();
  },

  take: (args) => {
    if (!args || args.length === 0) {
      logger.error("Specify an item (e.g. 'take key')");
      return;
    }

    const itemName = args.join(' ');
    player.pickItem(itemName);
    logger.success(`You took: ${itemName}`);
  },

  use: (args) => {
    if (!args || args.length === 0) {
      logger.error("Specify an item (e.g. 'use key')");
      return;
    }

    const itemName = args.join(' ');
    if (player.useItem(itemName)) {
      logger.success(`Used ${itemName} successfully!`);
    } else {
      logger.error(`Couldn't use ${itemName} or nothing happened`);
    }
  },

  inventory: () => {
    const items = player.inventory.listItems();
    logger.log(items.length > 0 
      ? `Inventory: ${items.join(', ')}` 
      : "Your inventory is empty");
  },

  solve: async (args) => {
    if (!args || args.length === 0) {
      logger.error("Specify a puzzle to solve (e.g. 'solve riddle')");
      return;
    }
    
    const puzzleName = args.join(' ').toLowerCase();
    const puzzle = puzzleSystem.getUnsolvedPuzzles().find(p => 
      p.name.toLowerCase() === puzzleName
    );
    
    if (!puzzle) {
      logger.error(`No unsolved puzzle named '${puzzleName}' found in this room`);
      return;
    }

    const answer = await new Promise<string>(resolve => {
      rl.question(`Solving ${puzzle.name}: ${puzzle.description}\nYour answer: `, resolve);
    });

    if (puzzleSystem.solvePuzzle(puzzle.id, answer)) {
      logger.success("✅ Correct! Puzzle solved");
      
      // Check if all puzzles are solved
      if (puzzleSystem.allPuzzlesSolved()) {
        logger.success("🎉 All puzzles solved! You can now attempt to escape");
        logger.log("Find the exit and use the command 'escape freedom'");
      }
    } else {
      logger.error("❌ Incorrect answer. Try again or ask for a hint");
    }
  },

  hint: (args) => {
    if (!args || args.length === 0) {
      logger.error("Specify a puzzle to get a hint (e.g. 'hint riddle')");
      return;
    }
    
    const puzzleName = args.join(' ').toLowerCase();
    const puzzle = puzzleSystem.getUnsolvedPuzzles().find(p => 
      p.name.toLowerCase() === puzzleName
    );
    
    if (!puzzle) {
      logger.error(`No unsolved puzzle named '${puzzleName}' found`);
      return;
    }
    
    logger.log(`💡 Hint for ${puzzle.name}: ${puzzle.hint}`);
  },

  escape: (args) => {
    if (!args || args.length === 0) {
      logger.error("Enter the escape code (e.g. 'escape freedom')");
      return;
    }
    
    const code = args.join(' ');
    if (escapeSystem.attemptEscape(code)) {
      const timeUsed = timer.getTimeUsed();
      logger.success(`🔓 You escaped successfully in ${timeUsed}!`);
      logger.log("Congratulations! You've won the game.");
      process.exit(0);
    } else {
      logger.error("❌ Incorrect escape code. Keep trying!");
    }
  },

  status: () => {
    logger.log(`Player: ${player.name}`);
    logger.log(`Location: ${player.currentRoom.name}`);
    
    // Inventory
    const items = player.inventory.listItems();
    logger.log(items.length > 0 
      ? `Inventory: ${items.join(', ')}` 
      : "Inventory is empty");
    
    // Puzzles
    const progress = puzzleSystem.getProgress();
    logger.log(`🧩 Puzzles solved: ${progress.solved}/${progress.total}`);
    
    // Time
    const time = timer.getTimeRemaining();
    logger.log(`⏱️ Time remaining: ${time.formatted}`);
  },

  time: () => {
    const time = timer.getTimeRemaining();
    logger.log(`⏱️ Time remaining: ${time.formatted}`);
  },

  help: () => {
    logger.log(`
AVAILABLE COMMANDS:
-------------------
look - Examine the current room
move <room> - Move to an adjacent room
take <item> - Pick up an item
use <item> - Use an item from your inventory
inventory - List your items
solve <puzzle> - Attempt to solve a puzzle
hint <puzzle> - Get a hint for a puzzle
escape <code> - Attempt to escape with the code
status - Show player status and progress
time - Show remaining time
help - Show this help
exit - Exit the game
    `.trim());
  },

  exit: () => {
    logger.success("Thanks for playing! Goodbye.");
    rl.close();
    process.exit(0);
  }
};

// Readline setup
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: '> '
});

// Handle program closure
rl.on('close', () => {
  logger.log("Goodbye!");
  process.exit(0);
});

// Check game state periodically
function checkGameState() {
  if (timer.isExpired()) {
    logger.log("\n⏱️ Time's up! You failed to escape.");
    process.exit(0);
  }
  
  setTimeout(checkGameState, 1000);
}

// Main game loop
function gameLoop() {
  rl.prompt();

  rl.once('line', (input) => {
    const [command, ...args] = input.trim().split(' ');
    if (!command) return gameLoop();

    if (command.toLowerCase() === 'exit') {
      commands.exit?.();
      return;
    }

    const action = commands[command.toLowerCase()];
    if (!action) {
      logger.error(`Unknown command: '${command}'. Type 'help' for options.`);
      return gameLoop();
    }

    try {
      action(args);
      gameLoop();
    } catch (error) {
      logger.error(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
      gameLoop();
    }
  });
}

// Start game systems
checkGameState();
gameLoop();