// models/EscapeSystem.ts
export class EscapeSystem {
    private escapeCode: string;
    private escapeUnlocked: boolean = false;

    constructor(escapeCode: string) {
        this.escapeCode = escapeCode;
    }

    attemptEscape(code: string): boolean {
        if (code.toLowerCase() === this.escapeCode.toLowerCase()) {
            this.escapeUnlocked = true;
            return true;
        }
        return false;
    }

    isEscaped(): boolean {
        return this.escapeUnlocked;
    }
}