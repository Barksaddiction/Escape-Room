import { Player } from '../models/Player';

export function useCommand(player: Player, args: string[]): void {
  const itemName = args[0];
  const item = player.inventory.getItem(itemName);

  if (!item) {
    console.log("You don't have that item.");
    return;
  }

  // Acción simple: desbloquear habitaciones si item es una llave
  const lockedRoom = player.currentRoom.adjacentRooms.find(r => r.isLocked);

  if (item.name.toLowerCase().includes('key') && lockedRoom) {
    lockedRoom.isLocked = false;
    console.log(`You used the ${item.name} to unlock ${lockedRoom.name}.`);
  } else {
    console.log(`You used the ${item.name}, but nothing happened.`);
  }
}
