// En models/NPC.ts
export class NPC {
    constructor(
        public name: string,
        public dialogues: string[],
        public currentDialogueIndex: number = 0
    ) {}

    talk(): string {
        const dialogue = this.dialogues[this.currentDialogueIndex];
        this.currentDialogueIndex = 
            (this.currentDialogueIndex + 1) % this.dialogues.length;
        return dialogue;
    }

    addDialogue(newDialogue: string): void {
        this.dialogues.push(newDialogue);
    }
} 