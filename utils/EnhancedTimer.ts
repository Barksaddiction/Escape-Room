// src/utils/EnhancedTimer.ts
export class EnhancedTimer {
  private startTime: number;
  private duration: number; // in milliseconds

  constructor(minutes: number) {
    this.duration = minutes * 60 * 1000;
    this.startTime = Date.now();
  }

  getTimeRemaining() {
    const elapsed = Date.now() - this.startTime;
    const remaining = Math.max(0, this.duration - elapsed);
    const minutes = Math.floor(remaining / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);
    
    return {
      minutes,
      seconds,
      formatted: `${minutes}m ${seconds}s`
    };
  }

  getTimeUsed() {
    const elapsed = Date.now() - this.startTime;
    const minutes = Math.floor(elapsed / 60000);
    const seconds = Math.floor((elapsed % 60000) / 1000);
    return `${minutes}m ${seconds}s`;
  }

  isExpired(): boolean {
    return (Date.now() - this.startTime) >= this.duration;
  }

  addTime(minutes: number): void {
    this.duration += minutes * 60 * 1000;
  }
} 