// En models/Objective.ts
export class Objective {
    private currentObjective: string;
    private objectivesList: string[];
    private completed: boolean;

    constructor() {
        this.currentObjective = "Encuentra la llave maestra para escapar";
        this.objectivesList = [
            "Explora la habitación inicial",
            "Resuelve el puzzle de la biblioteca",
            "Encuentra la llave oculta",
            "Escapa por la puerta principal"
        ];
        this.completed = false;
    }

    updateObjective(newObjective: string): void {
        this.currentObjective = newObjective;
    }

    completeObjective(): void {
        this.completed = true;
    }

    getCurrentObjective(): string {
        return this.currentObjective;
    }
}