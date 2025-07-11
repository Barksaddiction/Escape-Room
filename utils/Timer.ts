export class Timer {
  private duration: number; // en milisegundos
  private startTime: number;
  private isRunning: boolean;

  constructor(minutes: number) {
    this.duration = minutes * 60 * 1000;
    this.startTime = Date.now();
    this.isRunning = true;
  }

  getTimeRemaining(): string {
    const elapsed = Date.now() - this.startTime;
    const remaining = this.duration - elapsed;

    if (remaining <= 0) {
      this.isRunning = false;
      return "00:00";
    }

    const minutes = Math.floor(remaining / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);

    const mm = minutes.toString().padStart(2, '0');
    const ss = seconds.toString().padStart(2, '0');
    return `${mm}:${ss}`;
  }

  isExpired(): boolean {
    return !this.isRunning || (Date.now() - this.startTime >= this.duration);
  }
}
