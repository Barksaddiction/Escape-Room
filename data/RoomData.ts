import { Room } from '../models/Room';
import { riddlePuzzle } from './PuzzleData';
import { note, key } from './ItemData';

// Rooms
export const entrance = new Room(
  'Entrance',
  'The main entrance of the escape room.',
  [],
  [],
  false,
  []
);

export const libraryRoom = new Room(
  'Library',
  'A dusty room with old books.',
  [riddlePuzzle], // 🧩 Puzzle que desbloquea la siguiente habitación
  [note],
  false,
  []
);

export const storage = new Room(
  'Storage',
  'A small storage room. There’s a key here.',
  [],
  [key],
  true, // 🔒 Locked initially, se desbloquea al resolver el puzzle en Library
  []
);

// Set adjacent rooms
entrance.adjacentRooms = [libraryRoom];
libraryRoom.adjacentRooms = [entrance, storage];
storage.adjacentRooms = [libraryRoom];

// Export for use in index.ts
export const rooms = {
  entrance,
  libraryRoom,
  storage
};

