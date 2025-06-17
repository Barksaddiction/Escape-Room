// src/index.ts
import { Item } from './models/Item';
// src/index.ts
import { Room } from './models/Room';


const llave = new Item('llave');
const room = new Room('Sala', 'Puerta cerrada', [], [llave], true, []);

room.useItem('llave'); 