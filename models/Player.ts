import { Room } from './Room';
import { Item } from './Item';
import { Inventory } from './Inventory';

export class Player {
  name: string;
  currentRoom: Room;
  inventory: Inventory;

  constructor(name: string, startingRoom: Room) {
    this.name = name;
    this.currentRoom = startingRoom;
    this.inventory = new Inventory();
  }

  moveToRoom(roomName: string): void {
    const result = this.currentRoom.moveToRoom(roomName);
    if (typeof result === 'string') {
      console.log(result);
    } else {
      this.currentRoom = result;
      console.log(`Moved to room: ${result.name}`);
    }
  }

  pickItem(itemName: string): void {
    const item = this.currentRoom.items.find(i => i.name === itemName);
    if (item) {
      this.inventory.addItem(item);
      this.currentRoom.removeItems([itemName]);
      console.log(`Picked up: ${itemName}`);
    } else {
      console.log(`Item not found in the room.`);
    }
  }

  useItem(itemName: string): void {
    const item = this.inventory.use(itemName);
    if (item) {
      this.currentRoom.useItem(item.name);
    } else {
      console.log(`${itemName} not in inventory.`);
    }
  }
} 