import { Player } from '../models/Player';

export function unlockCommand(player: Player, args: string[]) {
  if (args.length === 0) {
    console.log("🔑 Please specify the room you want to unlock.");
    return;
  }

  const roomName = args.join(" ").toLowerCase();
  const adjacent = player.currentRoom.adjacentRooms.find(
    r => r.name.toLowerCase() === roomName
  );

  if (!adjacent) {
    console.log("🚪 That room is not adjacent.");
    return;
  }

  if (!adjacent.isLocked) {
    console.log("🚪 That room is already unlocked.");
    return;
  }

  adjacent.isLocked = false;
  console.log(`🔓 You unlocked the room: ${adjacent.name}.`);
}
 