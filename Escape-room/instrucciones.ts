// 🔐 Proyecto TypeScript – Simulador de Escape Room
//🎯 Objetivo: Crear una aventura por consola en la que el jugador debe escapar de una habitación resolviendo acertijos, encontrando objetos y desbloqueando puertas.
//Todo se basa en lógica, estructuras como arrays, pilas y árboles de decisiones.

//🧩 ¿Cómo funciona?
///El jugador está atrapado en una habitación virtual.
//Hay una serie de acertijos o acciones que deben resolverse en orden.
//Cada paso desbloquea una pista u objeto.
//El jugador puede explorar, usar objetos, combinar y probar claves.
//Se gana si resuelve todo en cierta cantidad de turnos o antes de que se acabe el tiempo. 

///escape-room-console/
//├── src/
//│   ├── core/                  # Lógica principal del juego
//│   │   ├── GameEngine.ts      # Motor principal del juego
//│   │   ├── Timer.ts           # Manejo del tiempo/turnos
//│   │   └── InputHandler.ts    # Procesamiento de comandos
//   ├── data/
 //  │   ├── RoomData.ts        # Definición de habitaciones
//│   │   ├── PuzzleData.ts      # Acertijos y soluciones
//│   │   └── ItemData.ts        # Objetos interactivos
//│   ├── models/
//│   │   ├── Room.ts            # Clase Habitación
//│   │   ├── Player.ts          # Estado del jugador
//│   │   ├── Inventory.ts       # Manejo de objetos (pila)
//│   │   └── Puzzle.ts          # Estructura de acertijos
//│   ├── utils/
//│   │   ├── ConsoleEffects.ts  # Colores y efectos de consola
//│   │   └── TextParser.ts      # Análisis de comandos de texto
//│   ├── commands/              # Sistema de comandos
//│   │   ├── MoveCommand.ts
//│   │   ├── UseCommand.ts
 //  │   ├── ExamineCommand.ts
  //│   └── CombineCommand.ts
//─ index.ts               # Punto de entrada
// test/                      # Pruebas unitarias
 //assets/                    # Archivos estáticos (opcional)
//tsconfig.json              # Configuración TypeScript
//package.json               # Dependencias y scripts
//  //README.md                  # Documentación