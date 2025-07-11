import { Player } from '../models/Player';

export function takeCommand(player: Player, args: string[]): void {
  const itemName = args[0];
  const itemIndex = player.currentRoom.items.findIndex(
    item => item.name.toLowerCase() === itemName.toLowerCase()
  );

  if (itemIndex === -1) {
    console.log("That item is not here.");
    return;
  }

  const item = player.currentRoom.items.splice(itemIndex, 1)[0];
  player.inventory.addItem(item);
  console.log(`You picked up the ${item.name}.`);
}
