export class ObjectiveSystem {
    private objectives: string[];
    private currentObjectiveIndex: number;
    constructor() {
        this.objectives = [
            "Find the master key",
            "Solve the library puzzle",
            "Escape through the main door"
        ];
        this.currentObjectiveIndex = 0;
    }
    getCurrentObjective(): string {
        return this.objectives[this.currentObjectiveIndex];
    }
    completeCurrentObjective(): void {
        if (this.currentObjectiveIndex < this.objectives.length - 1) {
            this.currentObjectiveIndex++;
        }
    }
}
