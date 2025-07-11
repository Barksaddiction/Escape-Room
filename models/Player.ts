import { Room } from './Room';
import { Inventory } from './Inventory';
import { Puzzle } from './Puzzle';

export class Player {
  name: string;
  currentRoom: Room;
  inventory: Inventory;
  visitedRooms: Room[] = [];
  solvedPuzzles: Puzzle[] = [];

  constructor(name: string, startingRoom: Room) {
    this.name = name;
    this.currentRoom = startingRoom;
    this.inventory = new Inventory(8);
    this.visitedRooms.push(startingRoom);
  }

  moveToRoom(room: Room): void {
    if (room.isLocked) {
      console.log("🚫 The door is locked.");
      return;
    }

    this.currentRoom = room;

    if (!this.visitedRooms.includes(room)) {
      this.visitedRooms.push(room);
    }

    console.log(`📍 You moved to ${room.name}.`);
  }

  pickItem(itemName: string): void {
    const roomItem = this.currentRoom.items
      .find(i => i.name.toLowerCase() === itemName.toLowerCase());
    
    if (!roomItem) {
      console.log(`❌ "${itemName}" doesn't exist in this room`);
      return;
    }

    if (this.inventory.addItem(roomItem)) {
      this.currentRoom.removeItems([roomItem.name]);
    }
  }

  useItem(itemName: string): void {
    const item = this.inventory.getItem(itemName);
    if (!item) {
      console.log(`❌ ${itemName} not in inventory.`);
      return;
    }

    // Intenta usar el item en la habitación actual
    this.currentRoom.useItem(item.name);

    // Verifica si el item es una llave para habitaciones adyacentes
    if (item.name.toLowerCase().includes('key')) {
      const lockedRoom = this.currentRoom.adjacentRooms.find(r => r.isLocked);
      if (lockedRoom) {
        lockedRoom.unlockDoor();
        console.log(`🔓 You unlocked ${lockedRoom.name} with the ${item.name}`);
        this.inventory.removeItem(item.name); // Consume la llave
      }
    }
  }

  getSolvedPuzzles(): string[] {
    return this.solvedPuzzles.map(p => p.name);
  }

  getProgress(): { rooms: number, puzzles: number } {
    return {
      rooms: this.visitedRooms.length,
      puzzles: this.solvedPuzzles.length
    };
  }

  // Método adicional para resolver puzzles
  solvePuzzle(puzzleName: string, answer: string): boolean {
    const puzzle = this.currentRoom.puzzles.find(p => p.name === puzzleName);
    if (!puzzle) {
      console.log(`❌ Puzzle "${puzzleName}" not found in this room`);
      return false;
    }

    if (puzzle.isSolved) {
      console.log(`✅ Puzzle "${puzzleName}" is already solved`);
      return true;
    }

    const result = puzzle.attemptSolve(answer);
    if (result) {
      this.solvedPuzzles.push(puzzle);
      console.log(`🎉 You solved the puzzle "${puzzleName}"!`);
      return true;
    }

    return false;
  }
}

