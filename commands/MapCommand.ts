import { Player } from '../models/Player';

export function mapCommand(player: Player) {
  const currentRoom = player.currentRoom;
  console.log(`🗺️ You are in: ${currentRoom.name}`);
  console.log("Connected rooms:");
  currentRoom.adjacentRooms.forEach(room => {
    const status = room.isLocked ? '🔒 Locked' : '🔓 Unlocked';
    console.log(`- ${room.name} (${status})`);
  });
}

