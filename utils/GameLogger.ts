export class GameLogger {
  private static instance: GameLogger;
  private logs: string[] = [];
  private constructor() {}

  public static getInstance(): GameLogger {
    if (!GameLogger.instance) {
      GameLogger.instance = new GameLogger();
    }
    return GameLogger.instance;
  }

  log(message: string): void {
    const timestamp = new Date().toISOString();
    const logEntry = `[${timestamp}] ${message}`;
    this.logs.push(logEntry);
    console.log(logEntry);
  }

  error(message: string): void {
    this.log(`❌ ERROR: ${message}`);
  }

  success(message: string): void {
    this.log(`✅ ${message}`);
  }

  getLogHistory(): string[] {
    return [...this.logs];
  }

  saveToFile(): void {
    // Implementación para guardar logs en archivo
  }
}