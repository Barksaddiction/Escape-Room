

import { Puzzle } from './Puzzle'
import { Item } from './Item'

 
export class Room {
    name: string
    description: string
    puzzles: Puzzle[]
    items: Item[]
    isLocked: boolean
    adjacentRooms: Room[]

    constructor(name: string, description: string, puzzles: Puzzle[], items: Item[], isLocked: boolean, adjacentRooms: Room[]) {
        this.name = name
        this.description = description
        this.puzzles = puzzles
        this.items = items
        this.isLocked = isLocked
        this.adjacentRooms = adjacentRooms
    }

    moveToRoom(targetRoomName: string): Room | string {
  const targetRoom: Room | undefined = this.adjacentRooms.find(
    (room: Room) => room.name === targetRoomName
  );

  if (!targetRoom) {
    return "Room not found";
  }

  if (targetRoom.isLocked) {
    return "The door is locked.";
  }

  return targetRoom;
}


    useItem(itemName: string) {
      const targetItem = this.items.find((item) => item.name === itemName);

      if (!targetItem) {
    console.log(`It seems that the item are not here: ${itemName}`);
    return;
  }
  console.log(`You use this item: ${targetItem.name}`);
  if (targetItem.name === 'Key') {
    this.isLocked = false;
    console.log(`¡You unlocked the room using the ${targetItem.name}!`);
  }


    }

    addItems(newItems: Item[]): void {
    for (const item of newItems) {
      this.items.push(item); 
    }
  }

    removeItems(itemsNames: string[]) {
      this.items = this.items.filter(item => !itemsNames.includes(item.name))

    }

    unlockDoor(): void {
      if (this.isLocked) {
        this.isLocked = false;
        console.log("This door is unlocked") 
      } else {
        console.log("Door is already unlocked ")
      }

      
 
    }
    lockDoor(): void {
  if (!this.isLocked) {
    this.isLocked = true;
    console.log("The door is now locked.");
  } else {
    console.log("The door is already locked.");
  }
}
describeRoom(): void {
  console.log(`Room: ${this.name}`);
  console.log(`Description: ${this.description}`);
  console.log(`Items: ${this.items.map(item => item.name).join(", ") || 'None'}`);
  console.log(`Locked: ${this.isLocked ? 'Yes' : 'No'}`);
  console.log(`Adjacent rooms: ${this.adjacentRooms.map(room => room.name).join(", ") || 'None'}`);
}
allPuzzlesSolved(): boolean {
  return this.puzzles.every(puzzle => puzzle.isSolved);
}
getItemByName(name: string): Item | undefined {
  return this.items.find(item => item.name === name);
}
solvePuzzle(puzzleName: string): void {
  const puzzle = this.puzzles.find(p => p.name === puzzleName);
  if (!puzzle) {
    console.log(`No puzzle found with the name: ${puzzleName}`);
    return;
  }

  if (puzzle.isSolved) {
    console.log(`Puzzle "${puzzle.name}" is already solved.`);
    return;
  }

  puzzle.isSolved = true;
  console.log(`You solved the puzzle: ${puzzle.name}`);
}
conditionalUnlock(): void {
  if (this.allPuzzlesSolved()) {
    this.unlockDoor();
  } else {
    console.log("You can't unlock the door yet. Solve all puzzles first.");
  }
}





  }



  



