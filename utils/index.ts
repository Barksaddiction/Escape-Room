import readline from 'readline';
import { Player } from './models/Player';
import { rooms } from './data/RoomData';
import { GameLogger } from './utils/GameLogger';
import { EnhancedTimer } from './utils/EnhancedTimer';
import { PuzzleSystem, Puzzle } from './models/PuzzleSystem';
import { EscapeSystem } from './models/EscapeSystem';
import { Item, ItemType } from './models/Item';

// Configuración inicial
const logger = GameLogger.getInstance();
const player = new Player("Adventurer", rooms.entrance);
const timer = new EnhancedTimer(60); // 60 minutos para escapar
const puzzleSystem = new PuzzleSystem();
const escapeSystem = new EscapeSystem("freedom");

// Añadir todos los puzzles a PuzzleSystem
Object.values(rooms).forEach(room => {
  room.puzzles.forEach(puzzle => {
    puzzleSystem.addPuzzle(puzzle);
  });
});

// Combinaciones de ítems
const combinableItems: Record<string, {result: Item, message: string}> = {
  "green_chemical+yellow_chemical": {
    result: new Item("Antidote", "Glowing green-yellow liquid", ItemType.CONSUMABLE),
    message: "The chemicals fuse into a glowing antidote!"
  },
  "yellow_chemical+green_chemical": {
    result: new Item("Antidote", "Glowing green-yellow liquid", ItemType.CONSUMABLE),
    message: "The chemicals fuse into a glowing antidote!"
  },
  "scroll+telescope": {
    result: new Item("Star_Map", "Detailed constellation map", ItemType.DOCUMENT),
    message: "You combine the scroll and telescope into a star map!"
  },
  "telescope+scroll": {
    result: new Item("Star_Map", "Detailed constellation map", ItemType.DOCUMENT),
    message: "You combine the scroll and telescope into a star map!"
  }
};

logger.success("🔥 ESCAPE ROOM CONSOLE 🔥");
logger.log("You have 60 minutes to solve all puzzles and escape!");
logger.log("Type 'help' for available commands");

// Sistema de comandos
const commands: Record<string, (args?: string[]) => void> = {
  look: () => {
    logger.log(player.currentRoom.getRoomInfo());
    
    const unsolvedPuzzles = puzzleSystem.getUnsolvedPuzzles();
    if (unsolvedPuzzles.length > 0) {
      logger.log("💡 Puzzles in this room:");
      unsolvedPuzzles.forEach(puzzle => {
        logger.log(`- ${puzzle.name}: ${puzzle.description}`);
        if (puzzle.requiredItem) {
          logger.log(`  Requires item: ${puzzle.requiredItem}`);
        }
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
      
      // Mostrar habitaciones adyacentes disponibles
      if (player.currentRoom.adjacentRooms.length > 0) {
        const availableRooms = player.currentRoom.adjacentRooms.map(r => r.name);
        logger.log(`Available rooms: ${availableRooms.join(', ')}`);
      }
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
    const roomItemNames = player.currentRoom.items.map(item => item.name);
    
    if (!roomItemNames.includes(itemName)) {
      logger.error(`Item '${itemName}' not found in this room`);
      if (roomItemNames.length > 0) {
        logger.log(`Available items: ${roomItemNames.join(', ')}`);
      }
      return;
    }

    player.pickItem(itemName);
    logger.success(`You took: ${itemName}`);
  },

  use: (args) => {
    if (!args || args.length === 0) {
      logger.error("Specify an item (e.g. 'use key')");
      return;
    }

    const itemName = args.join(' ');
    const item = player.inventory.getItem(itemName);
    
    if (!item) {
      logger.error(`You don't have '${itemName}' in your inventory`);
      return;
    }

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
      const puzzles = puzzleSystem.getUnsolvedPuzzles().map(p => p.name);
      if (puzzles.length > 0) {
        logger.log(`Available puzzles: ${puzzles.join(', ')}`);
      }
      return;
    }

    // Verificar ítem requerido
    if (puzzle.requiredItem && !player.inventory.hasItem(puzzle.requiredItem)) {
      logger.error(`You need ${puzzle.requiredItem} to solve this puzzle!`);
      return;
    }

    const answer = await new Promise<string>(resolve => {
      rl.question(`Solving ${puzzle.name}: ${puzzle.description}\nYour answer: `, resolve);
    });

    if (puzzle.attemptSolve(answer)) {
      logger.success("✅ Correct! Puzzle solved");
      
      // Verificar si todos los puzzles están resueltos
      if (puzzleSystem.allPuzzlesSolved()) {
        logger.success("🎉 All puzzles solved! You can now attempt to escape");
        logger.log("Find the exit and use the command 'escape [code]'");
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

  combine: (args) => {
    combineCommand(args, player, combinableItems);
  },

  status: () => {
    // Player status
    logger.log(`Player: ${player.name}`);
    logger.log(`Location: ${player.currentRoom.name}`);
    logger.log(`Health: ${player.health}%`);
    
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
combine <item1> <item2> - Combine two items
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

// Configuración de readline
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: '> '
});

// Manejar el cierre del programa
rl.on('close', () => {
  logger.log("Goodbye!");
  process.exit(0);
});

// Verificar tiempo periódicamente
function checkGameState() {
  if (timer.isExpired()) {
    logger.log("\n⏱️ Time's up! You failed to escape.");
    process.exit(0);
  }
  
  setTimeout(checkGameState, 1000); // Verificar cada segundo
}

// Bucle principal del juego
function gameLoop() {
  rl.prompt();

  rl.once('line', (input) => {
    const trimmedInput = input.trim();
    if (!trimmedInput) {
      gameLoop();
      return;
    }

    const [command, ...args] = trimmedInput.split(' ');

    if (command.toLowerCase() === 'exit') {
      commands.exit?.();
      return;
    }

    const action = commands[command.toLowerCase()];
    if (!action) {
      logger.error(`Unknown command: '${command}'. Type 'help' for options.`);
      gameLoop();
      return;
    }

    try {
      action(args);
      gameLoop();
    } catch (error) {
      logger.error(`Error executing command: ${error instanceof Error ? error.message : 'Unknown error'}`);
      gameLoop();
    }
  });
}

// Iniciar verificación de tiempo
checkGameState();

// Iniciar el juego
gameLoop(); 
