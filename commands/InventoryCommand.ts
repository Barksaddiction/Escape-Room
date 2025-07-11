import { Player } from '../models/Player';

export function inventoryCommand(player: Player): void {
  const items = player.inventory.listItems();

  if (items.length === 0) {
    console.log("Your inventory is empty.");
  } else {
    console.log("Inventory:", items.join(', '));
  }
}
 