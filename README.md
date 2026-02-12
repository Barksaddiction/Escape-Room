# 🔐 Escape Room - TypeScript

A text-based escape room game developed in TypeScript, featuring object-oriented programming principles and complex data structures.

## 📋 Description

Interactive escape room game where players navigate through locked rooms, collect items, solve puzzles, and progress through the game using an inventory system and room mechanics.

## 🎮 Features

- **Player System**: Character with name, inventory, and room navigation
- **Inventory Management**: Pick up, use, and list items
- **Room System**: Multiple interconnected rooms with locks and puzzles
- **Item Types**: Different item categories (tools, readable objects, etc.)
- **Puzzle Mechanics**: Solve puzzles to unlock doors
- **Room Navigation**: Move between adjacent rooms

## 🏗️ Project Structure
```
Escape-Room/
├── models/
│   ├── Player.ts      # Player entity with inventory and actions
│   ├── Room.ts        # Room logic, items, and puzzles
│   ├── Item.ts        # Item properties and types
│   ├── Inventory.ts   # Inventory management system
│   └── Puzzle.ts      # Puzzle structure
└── index.ts           # Main game logic and initialization
```

## 🛠️ Technologies

- **TypeScript**: Main programming language
- **Node.js**: Runtime environment
- **OOP**: Object-Oriented Programming paradigm

## 🚀 Installation & Execution
```bash
# Clone the repository
git clone https://github.com/Barksaddiction/Escape-Room.git

# Navigate to the project directory
cd Escape-Room

# Install dependencies
npm install

# Run the game
npm start
```

## 💡 Key Data Structures

- **Arrays**: Item and puzzle collections
- **Objects**: Player, Room, Item, Inventory entities
- **Conditional Logic**: Door locks, puzzle solving, room navigation
- **Search & Filter**: Find items by name, filter inventory

## 📝 Code Example
```typescript
// Create items
const key = new Item('Key', 'A rusty key', 'tool')

// Create a locked room
const library = new Room('Library', 'Dusty old room', [], [key], true, [])

// Create player and pick up items
const player = new Player('Alex', library)
player.pickItem('Key')
player.useItem('Key') // Unlocks the room
```

## 🎯 Game Mechanics

1. **Item Collection**: Pick up items from rooms
2. **Item Usage**: Use items from inventory to unlock doors
3. **Puzzle Solving**: Solve all puzzles in a room to unlock it
4. **Room Movement**: Navigate between unlocked adjacent rooms

## 👤 Author

**Barksaddiction**
- GitHub: [@Barksaddiction](https://github.com/Barksaddiction)

## 📄 License

This project is open source and available under the MIT License.
