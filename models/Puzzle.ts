export class Puzzle {
  name: string
  solution: string
  isSolved: boolean
  hint?: string;

  constructor(name: string, solution: string, isSolved: boolean = false, hint?: string) {
    this.name = name
    this.solution = solution
    this.isSolved = isSolved
    this.hint = hint;
  }

  attemptSolve(answer: string): boolean {
    if (answer.toLowerCase() === this.solution.toLowerCase()) {
      this.isSolved = true
      console.log("✅ Correct! Puzzle solved.")
      return true
    } else {
      console.log("❌ Incorrect. Try again.")
      return false
    }
  }
   showHint(): void {
    if (this.hint) {
      console.log(`💡 Hint: ${this.hint}`);
    } else {
      console.log("ℹ️ No hint available for this puzzle.");
    }
  }
}






