import { Player } from '../models/Player';

export function statusCommand(player: Player) {
  console.log(`🧑 Player: ${player.name}`);
  console.log(`📍 Current Room: ${player.currentRoom.name}`);
  
  const visitedRooms = player.visitedRooms.map(r => r.name);
  console.log(`🚪 Visited Rooms: ${visitedRooms.join(', ') || 'None'}`);
  
  const solvedPuzzles = player.solvedPuzzles.map(p => p.name);
  console.log(`🧩 Solved Puzzles: ${solvedPuzzles.join(', ') || 'None'}`);
  
  // Corregido: usar listItems() en lugar de items
  const inventoryItems = player.inventory.listItems();
  console.log(`🎒 Inventory: ${inventoryItems.join(', ') || 'Empty'}`);
}