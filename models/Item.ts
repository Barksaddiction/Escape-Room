export enum ItemType {
    KEY = "KEY",
    TOOL = "TOOL",
    CONSUMABLE = "CONSUMABLE",
    DOCUMENT = "DOCUMENT",
    CLUE = "CLUE"
}

export class Item {
    constructor(
        public name: string,
        public description: string,
        public type: ItemType = ItemType.TOOL,
        public usable: boolean = true
    ) {}

    use(): void {
        console.log(`Using item: ${this.name}`);
    }
} 