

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

    addItems() {

    }

    removeItems() {

    }

    unlockDoor() {

    }
  }



  



