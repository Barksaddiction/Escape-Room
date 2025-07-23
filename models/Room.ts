
import { Puzzle } from './Puzzle';
import { Item } from './Item';

export class Room {
  name: string;
  description: string;
  puzzles: Puzzle[];
  items: Item[];
  isLocked: boolean;
  adjacentRooms: Room[];

  constructor(
    name: string,
    description: string,
    puzzles: Puzzle[] = [],
    items: Item[] = [],
    isLocked: boolean = false,
    adjacentRooms: Room[] = []
  ) {
    this.name = name;
    this.description = description;
    this.puzzles = puzzles;
    this.items = items;
    this.isLocked = isLocked;
    this.adjacentRooms = adjacentRooms;
  }

  moveToRoom(targetRoomName: string): Room | string {
    const targetRoom = this.adjacentRooms.find(room => room.name === targetRoomName);
    if (!targetRoom) return "Room not found";
    if (targetRoom.isLocked) return "The door is locked.";
    return targetRoom;
  }

  useItem(itemName: string): void {
    const targetItem = this.items.find(i => i.name === itemName);
    if (!targetItem) {
      console.log(`It seems that the item is not here: ${itemName}`);
      return;
    }
    console.log(`You use this item: ${targetItem.name}`);
    if (targetItem.name === 'Key') {
      this.isLocked = false;
      console.log(`¡You unlocked the room using the ${targetItem.name}!`);
    }
  }

  addItems(newItems: Item[]): void {
    this.items.push(...newItems);
  }

  removeItems(itemsNames: string[]): void {
    this.items = this.items.filter(item => !itemsNames.includes(item.name));
  }

  unlockDoor(): void {
    if (this.isLocked) {
      this.isLocked = false;
      console.log("This door is unlocked");
    } else {
      console.log("Door is already unlocked");
    }
  }

  getRoomInfo(): string {
    return `
Room: ${this.name}
Description: ${this.description}
Items: ${this.items.map(item => item.name).join(', ') || "None"}
Locked: ${this.isLocked ? "Yes" : "No"}
Adjacent rooms: ${this.adjacentRooms.map(r => r.name).join(', ') || "None"}
Puzzles: ${this.puzzles.length}
    `.trim();
  }
}  



  



