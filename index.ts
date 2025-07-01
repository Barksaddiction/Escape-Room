
import { Player } from './models/Player';
import { rooms } from './data/RoomData';

import { lookCommand } from './commands/LookCommand';
import { moveCommand } from './commands/MoveCommand';
import { takeCommand } from './commands/TakeCommand';
import { dropCommand } from './commands/DropCommand';
import { inventoryCommand } from './commands/InventoryCommand';
import { useCommand } from './commands/UseCommand';


const player = new Player('Player1', rooms.entrance);


console.log('\n📍 Look (inicio)');
lookCommand(player);

console.log('\n➡️  Move to Library');
moveCommand(player, ['Library']);

console.log('\n👀 Look after move');
lookCommand(player);

console.log('\n👜 Take "book"');
takeCommand(player, ['book']);

console.log('\n🎒 Inventory');
inventoryCommand(player);

console.log('\n🛠 Use "book"');
useCommand(player, ['book']);

console.log('\n📤 Drop "book"');
dropCommand(player, ['book']);

console.log('\n🎒 Inventory después de drop');
inventoryCommand(player);

console.log('\n📍 Look final');
lookCommand(player);


 



  
   





