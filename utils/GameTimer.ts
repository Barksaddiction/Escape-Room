export class GameTimer {
    private startTime: number;
    private elapsedTime: number;
    constructor() {
        this.startTime = Date.now();
        this.elapsedTime = 0;
    }
    update(): void {
        this.elapsedTime = Date.now() - this.startTime;
    }
    getFormattedTime(): string {
        const seconds = Math.floor(this.elapsedTime / 1000) % 60;
        const minutes = Math.floor(this.elapsedTime / 60000);
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
}