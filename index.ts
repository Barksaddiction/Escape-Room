import { Room } from './models/Room'
import { Item } from './models/Item'
import { Player } from './models/Player'


// Creamos algunos items
const note = new Item('Note', 'An old piece of paper with strange symbols.', 'readable')
const key = new Item('Key', 'A rusty key that might open something.', 'tool')

// Creamos una habitación
const library = new Room(
  'Library',
  'A dusty old room full of books.',
  [],          // puzzles
  [note],      // items
  true,        // isLocked
  []           // adjacentRooms
)

// Creamos un jugador
const player = new Player('Alex', library)

// Mostramos la habitación actual
console.log(`🔍 Current Room: ${player.currentRoom.name}`)

// El jugador recoge la nota
player.pickItem('Note')

// El jugador intenta usar la nota (no desbloquea nada, pero se prueba la lógica)
player.useItem('Note')

// Agregamos la llave a la habitación
library.addItems([key])

// El jugador recoge la llave
player.pickItem('Key')

// El jugador usa la llave (debería desbloquear la habitación)
player.useItem('Key')

// Mostramos el estado final de la habitación
console.log(`🔓 Room Locked? ${library.isLocked ? 'Yes' : 'No'}`)



