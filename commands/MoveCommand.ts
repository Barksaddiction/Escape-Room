import { Player } from '../models/Player';

export function moveCommand(player: Player, args: string[]): void {
  const targetRoomName = args[0];
  const targetRoom = player.currentRoom.adjacentRooms.find(
    room => room.name.toLowerCase() === targetRoomName.toLowerCase()
  );

  if (!targetRoom) {
    console.log("You can't go there.");
  } else if (targetRoom.isLocked) {
    console.log('The door is locked.');
  } else {
    player.currentRoom = targetRoom;
    console.log(`You moved to ${targetRoom.name}.`);
  }
}

 

