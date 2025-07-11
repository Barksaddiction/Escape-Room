import { Player } from "./Player";
type Achievement = {
    title: string;
    description: string;
    earned: boolean;
};
export class AchievementSystem {
    private achievements: Achievement[];
    constructor() {
        this.achievements = [
            {
                title: "First Steps",
                description: "Explore your first room",
                earned: false
            },
            {
                title: "Collector",
                description: "Find 3 items",
                earned: false
            },
            {
                title: "Puzzle Solver",
                description: "Complete your first puzzle",
                earned: false
            }
        ];
    }
    checkAchievements(player: Player): Achievement[] {
        const earned: Achievement[] = [];
        
        // First Steps: Visit more than one room
        if (!this.achievements[0].earned && player.visitedRooms.length > 1) {
            this.achievements[0].earned = true;
            earned.push(this.achievements[0]);
        }
        
        // Collector: Have 3 or more items
        if (!this.achievements[1].earned && player.inventory.listItems().length >= 3) {
            this.achievements[1].earned = true;
            earned.push(this.achievements[1]);
        }
        
        // Puzzle Solver: Complete 1 puzzle
        if (!this.achievements[2].earned && player.solvedPuzzles.length > 0) {
            this.achievements[2].earned = true;
            earned.push(this.achievements[2]);
        }
        
        return earned;
    }
    getEarnedAchievements(): Achievement[] {
        return this.achievements.filter(a => a.earned);
    }
} 