export function helpCommand() {
  console.log(`📜 Available commands:
  - look: examine the current room
  - move <room name>: move to an adjacent room
  - take <item name>: pick up an item from the room
  - drop <item name>: drop an item in the current room
  - inventory: list your inventory
  - use <item name>: use an item from your inventory
  - map: show adjacent rooms
  - unlock <room name>: unlock a locked adjacent room
  - help: show this help message
  - exit: exit the game
    - solve: try to answer the puzzle in the current room
`);
}

