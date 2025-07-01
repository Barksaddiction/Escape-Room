import { Player } from '../models/Player';

export function lookCommand(player: Player): void {
  const room = player.currentRoom;
  console.log(`You are in ${room.name}.`);
  console.log(room.description);
  console.log('Items:', room.items.map(item => item.name).join(', ') || 'none');
  console.log('Adjacent Rooms:', room.adjacentRooms.map(r => r.name).join(', ') || 'none');
}

