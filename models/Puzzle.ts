export class Puzzle {
    solved: boolean = false;
    
    constructor(
        public id: string,
        public name: string,
        public description: string,
        public solution: string | string[],
        public hint: string,
        public requiredItem?: string
    ) {}

    attemptSolve(answer: string): boolean {
        const normalizedAnswer = answer.trim().toLowerCase();
        let isCorrect = false;

        if (Array.isArray(this.solution)) {
            isCorrect = this.solution
                .map(sol => sol.toLowerCase())
                .includes(normalizedAnswer);
        } else {
            isCorrect = normalizedAnswer === this.solution.toLowerCase();
        }

        if (isCorrect) {
            this.solved = true;
        }

        return isCorrect;
    }

    showHint(): string {
        return this.hint;
    }
} 






