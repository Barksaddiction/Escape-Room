// models/SimpleDialogSystem.ts

export class SimpleDialogSystem {
    private dialogs: Map<string, string[]>;
    private currentDialogIndex: Map<string, number>;

    constructor() {
        this.dialogs = new Map();
        this.currentDialogIndex = new Map();
        
        // Predefined dialogs
        this.addDialog("guard", [
            "Stay alert, traveler.",
            "The library holds ancient secrets.",
            "You'll need a key to proceed further."
        ]);
    }

    addDialog(character: string, lines: string[]): void {
        this.dialogs.set(character, lines);
        this.currentDialogIndex.set(character, 0);
    }

    startDialog(character: string): string | null {
        const normalizedChar = character.toLowerCase();
        if (!this.dialogs.has(normalizedChar)) {
            return null;
        }
        
        const index = this.currentDialogIndex.get(normalizedChar) || 0;
        const lines = this.dialogs.get(normalizedChar)!;
        
        if (index >= lines.length) {
            return "I have nothing more to say.";
        }
        
        const response = lines[index];
        this.currentDialogIndex.set(normalizedChar, index + 1);
        return response;
    }
}