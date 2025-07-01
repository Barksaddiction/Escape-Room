export class Puzzle {
  name: string
  solution: string
  isSolved: boolean

  constructor(name: string, solution: string, isSolved: boolean = false) {
    this.name = name
    this.solution = solution
    this.isSolved = isSolved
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
}






