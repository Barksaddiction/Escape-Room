import readline from 'readline';
import { Player } from './models/Player';
import { rooms } from './data/RoomData';
import { GameLogger } from './utils/GameLogger';
import { ObjectiveSystem } from './models/ObjectiveSystem';
import { GameTimer } from './utils/GameTimer';
import { AchievementSystem } from './models/AchievementSystem';
import { SimpleDialogSystem } from './models/SimpleDialogSystem';
import { statusCommand } from './commands/StatusCommand';
import { Item } from './models/Item'; // Asegúrate de tener este archivo

// Configuración inicial
const logger = GameLogger.getInstance();
const player = new Player("Adventurer", rooms.entrance);
const objectiveSystem = new ObjectiveSystem();
const gameTimer = new GameTimer();
const achievementSystem = new AchievementSystem();
const dialogSystem = new SimpleDialogSystem();

logger.success("🔥 ESCAPE ROOM CONSOLE 🔥");
logger.log("Solve puzzles, find objects, and escape!");
logger.log("Type 'help' for available commands");

// Sistema de comandos
const commands: Record<string, (args?: string[]) => void> = {
    look: () => {
        const roomInfo = player.currentRoom.getRoomInfo();
        logger.log(roomInfo);
        
        const unsolvedPuzzles = player.currentRoom.puzzles.filter(p => !p.isSolved);
        if (unsolvedPuzzles.length > 0) {
            logger.log("💡 There's an unsolved puzzle in this room!");
        }
    },

    move: (args) => {
        if (!args || args.length === 0) {
            logger.error("Specify a direction (e.g. 'move north')");
            return;
        }

        const direction = args[0].toLowerCase();
        const targetRoom = player.currentRoom.adjacentRooms.find(room => 
            room.name.toLowerCase() === direction
        );

        if (!targetRoom) {
            logger.error(`No room in the '${direction}' direction`);
            const availableRooms = player.currentRoom.adjacentRooms.map(r => r.name);
            logger.log(`Available rooms: ${availableRooms.join(', ')}`);
            return;
        }

        player.moveToRoom(targetRoom);
    },

    take: (args) => {
        if (!args || args.length === 0) {
            logger.error("Specify an item (e.g. 'take key')");
            return;
        }

        const itemName = args.join(' ');
        const roomItems = player.currentRoom.items.map(i => i.name.toLowerCase());
        
        if (!roomItems.includes(itemName.toLowerCase())) {
            logger.error(`'${itemName}' not found in this room`);
            if (roomItems.length > 0) {
                logger.log(`Available items: ${player.currentRoom.items.map(i => i.name).join(', ')}`);
            }
            return;
        }

        player.pickItem(itemName);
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

        // Lógica para usar el ítem
        if (item.name.toLowerCase() === 'key') {
            const lockedRoom = player.currentRoom.adjacentRooms.find(r => r.isLocked);
            if (lockedRoom) {
                lockedRoom.unlockDoor();
                logger.success(`You unlocked the ${lockedRoom.name} room with the key!`);
            } else {
                logger.log("You used the key, but there are no locked doors here");
            }
        } else {
            logger.log(`You used ${item.name}, but nothing special happened`);
        }
    },

    inventory: () => {
        const items = player.inventory.listItems();
        logger.log(items.length > 0 
            ? `Inventory: ${items.join(', ')}` 
            : "Your inventory is empty");
    },

    solve: async (args) => {
        const unsolvedPuzzles = player.currentRoom.puzzles.filter(p => !p.isSolved);
        if (unsolvedPuzzles.length === 0) {
            logger.log("No puzzles to solve here");
            return;
        }

        const puzzle = unsolvedPuzzles[0];
        logger.log(`🧩 Puzzle: ${puzzle.name}`);
        if (puzzle.hint) {
            logger.log(`💡 Hint: ${puzzle.hint}`);
        }

        const answer = await new Promise<string>(resolve => {
            rl.question("Your answer: ", resolve);
        });

        if (puzzle.attemptSolve(answer.trim().toLowerCase())) {
            logger.success("✅ Correct! You solved the puzzle");
            // Recompensa por resolver puzzle
            const reward = new Item("Golden Key", "A key that seems to open something important", "key");
            player.currentRoom.addItems([reward]);
            logger.log(`✨ A ${reward.name} appeared in the room!`);
            objectiveSystem.completeCurrentObjective();
        }
    },

    status: () => {
        statusCommand(player);
    },

    objective: () => {
        logger.log(`📌 Current Objective: ${objectiveSystem.getCurrentObjective()}`);
    },

    time: () => {
        gameTimer.update();
        logger.log(`⏱️ Play Time: ${gameTimer.getFormattedTime()}`);
    },

    talk: (args) => {
        if (!args || args.length === 0) {
            logger.error("Specify a character to talk to");
            return;
        }
        
        const character = args.join(' ');
        const response = dialogSystem.startDialog(character);
        if (response) {
            logger.log(`${character}: ${response}`);
        } else {
            logger.error(`No character named '${character}' found`);
        }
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
solve - Attempt to solve a puzzle
status - Show player status
objective - Show current objective
time - Show play time
talk <character> - Talk to a character
help - Show this help
exit - Exit the game
        `);
    },

    // Corrección clave: hacer que exit no requiera argumentos
    exit: () => {
        logger.success("Thanks for playing! Goodbye.");
        rl.close();
        process.exit(0);
    }
};

// Historial de comandos
const commandHistory: string[] = [];
const MAX_HISTORY = 10;

function addToHistory(command: string): void {
    commandHistory.push(command);
    if (commandHistory.length > MAX_HISTORY) {
        commandHistory.shift();
    }
}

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

// Bucle principal del juego
function gameLoop() {
    rl.prompt();

    rl.once('line', (input) => {
        const trimmedInput = input.trim();
        if (!trimmedInput) {
            return gameLoop();
        }

        addToHistory(trimmedInput);
        const [command, ...args] = trimmedInput.split(' ');

        if (command.toLowerCase() === 'exit') {
            commands.exit();  // Ahora podemos llamarlo sin argumentos
            return;
        }

        const action = commands[command.toLowerCase()];
        if (!action) {
            logger.error(`Unknown command: '${command}'. Type 'help' for options.`);
            return gameLoop();
        }

        try {
            if (command.toLowerCase() === 'solve') {
                (async () => {
                    await action(args);
                    gameLoop();
                })();
            } else {
                action(args);
                gameLoop();
            }
        } catch (error) {
            logger.error(`Error executing command: ${error instanceof Error ? error.message : 'Unknown error'}`);
            gameLoop();
        }
    });
}

// Iniciar el juego
gameLoop(); 