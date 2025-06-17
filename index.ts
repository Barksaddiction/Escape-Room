
import { Room } from './models/Room';




 
const room1 = new Room("Habitación 1", "Sala inicial", [], [], false, []);
const room2 = new Room("Habitación 2", "Sala con acertijo", [], [], false, []);
const room3 = new Room("Habitación 3", "Sala bloqueada", [], [], true, []);

// Establecer habitaciones adyacentes
room1.adjacentRooms = [room2, room3];
room2.adjacentRooms = [room1];
room3.adjacentRooms = [room1];

// Probar moverse a habitación no bloqueada
const result1 = room1.moveToRoom("Habitación 2");
console.log("Intento 1:", result1);

// Probar moverse a habitación bloqueada
const result2 = room1.moveToRoom("Habitación 3");
console.log("Intento 2:", result2);

// Probar moverse a una habitación inexistente
const result3 = room1.moveToRoom("Habitación 4");
console.log("Intento 3:", result3);