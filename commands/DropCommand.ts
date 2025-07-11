import { Player } from '../models/Player';

export function dropCommand(player: Player, args: string[]): void {
  const itemName = args[0];
  const item = player.inventory.removeItem(itemName);

  if (!item) {
    console.log("You don't have that item.");
    return;
  }

  player.currentRoom.items.push(item);
  console.log(`You dropped the ${item.name}.`);
}
 