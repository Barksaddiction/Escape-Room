export class Puzzle {
    isSolved: boolean = false;
    
    constructor(
        public id: string,
        public name: string,
        public description: string,
        public solution: string | string[],
        public hint: string, // Ahora es obligatorio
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
            this.isSolved = true;
        }

        return isCorrect;
    }
}

export class PuzzleSystem {
    private puzzles: Puzzle[] = [];

    addPuzzle(puzzle: Puzzle): void {
        this.puzzles.push(puzzle);
    }

    getPuzzle(puzzleId: string): Puzzle | undefined {
        return this.puzzles.find(p => p.id === puzzleId);
    }

    getUnsolvedPuzzles(): Puzzle[] {
        return this.puzzles.filter(puzzle => !puzzle.isSolved);
    }

    solvePuzzle(puzzleId: string, answer: string): boolean {
        const puzzle = this.getPuzzle(puzzleId);
        return puzzle?.attemptSolve(answer) || false;
    }

    allPuzzlesSolved(): boolean {
        return this.puzzles.every(puzzle => puzzle.isSolved);
    }

    getProgress(): { solved: number; total: number } {
        const solved = this.puzzles.filter(p => p.isSolved).length;
        return {
            solved,
            total: this.puzzles.length
        };
    }
}