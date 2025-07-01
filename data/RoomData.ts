import { Room } from '../models/Room';

import { puzzles } from './PuzzleData';
import { note, key } from './ItemData';
import { riddlePuzzle } from './PuzzleData'; 

// Rooms
export const entrance = new Room('Entrance', 'The main entrance of the escape room.', [], [], false, []);
export const libraryRoom = new Room(
  "Library",
  "A dusty room with old books.",
  [riddlePuzzle], // Aquí sí tiene puzzle
  [note, key],
  true,
  []
);
export const storage = new Room('Storage', 'A small storage room. There’s a key here.', [], [key], false, []);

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
