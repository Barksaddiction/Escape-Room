import { Room } from '../models/Room';
import { Item, ItemType } from '../models/Item';
import { Puzzle } from '../models/PuzzleSystem';

// Crear ítems con tipos correctos
const torch = new Item('Torch', 'A wooden torch that could be lit', ItemType.TOOL);
const key = new Item('Key', 'A rusty key', ItemType.KEY);
const formula = new Item('Formula', 'Lab notes', ItemType.DOCUMENT);
const scroll = new Item('Scroll', 'Mythology of constellations', ItemType.DOCUMENT);
const greenChemical = new Item('Green_Chemical', 'Viscous green liquid', ItemType.CONSUMABLE);
const yellowChemical = new Item('Yellow_Chemical', 'Glowing yellow substance', ItemType.CONSUMABLE);
const telescope = new Item('Telescope', 'Brass telescope', ItemType.TOOL);
const gateKey = new Item('Gate_Key', 'Ornate key shaped like a constellation', ItemType.KEY);
const clueNote = new Item('Clue_Note', 'Hidden message', ItemType.CLUE);

// Crear puzzles con todos los argumentos requeridos
const riddlePuzzle = new Puzzle(
    "puzzle1", 
    "The Riddle", 
    "What has keys but can't open locks?", 
    "piano", 
    "It's a musical instrument" // Hint ahora obligatorio
);

const numberPuzzle = new Puzzle(
    "puzzle2", 
    "Number Combination", 
    "Enter the correct 3-digit code", 
    ["123", "321", "456"], 
    "Check the back of the painting" // Hint
);

const symbolPuzzle = new Puzzle(
    "puzzle3", 
    "Symbol Sequence", 
    "Arrange the symbols in the correct order", 
    "moon-star-sun", 
    "Think about the night sky" // Hint
);

// Crear habitaciones con todos los argumentos
export const rooms = {
    entrance: new Room(
        "Entrance Hall",
        "A grand hall with marble floors. Dusty portraits line the walls.",
        [riddlePuzzle],
        [torch, clueNote],
        false,
        [] // Adjacent rooms se llenará después
    ),

    library: new Room(
        "Ancient Library",
        "Floor-to-ceiling bookshelves covered in cobwebs. A reading desk sits in the center.",
        [numberPuzzle],
        [formula, scroll],
        false,
        []
    ),

    laboratory: new Room(
        "Alchemy Lab",
        "Bubbling beakers and strange instruments. Chemical smells fill the air.",
        [],
        [greenChemical, yellowChemical],
        true,
        []
    ),

    observatory: new Room(
        "Star Observatory",
        "A domed room with a large telescope pointed at the night sky.",
        [symbolPuzzle],
        [telescope],
        false,
        []
    ),

    garden: new Room(
        "Secret Garden",
        "Moonlight illuminates overgrown plants and a fountain. The exit gate is here!",
        [],
        [gateKey],
        true,
        []
    )
};

// Establecer conexiones entre habitaciones
rooms.entrance.adjacentRooms.push(rooms.library);
rooms.library.adjacentRooms.push(rooms.entrance, rooms.laboratory, rooms.observatory);
rooms.laboratory.adjacentRooms.push(rooms.library);
rooms.observatory.adjacentRooms.push(rooms.library, rooms.garden);
rooms.garden.adjacentRooms.push(rooms.observatory); 