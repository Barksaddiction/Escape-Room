// En models/ScoreSystem.ts
export class ScoreSystem {
    private score: number;
    private multipliers: { [key: string]: number };

    constructor() {
        this.score = 0;
        this.multipliers = {
            puzzleSolved: 100,
            itemCollected: 50,
            roomDiscovered: 30,
            timeBonus: 10 // puntos por segundo restante
        };
    }

    addPoints(action: string, multiplier?: number): void {
        const points = this.multipliers[action] * (multiplier || 1);
        this.score += Math.floor(points);
    }

    getScore(): number {
        return this.score;
    }
}