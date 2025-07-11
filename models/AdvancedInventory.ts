import { Item } from './Item'; 
import { Inventory } from './Inventory';


export class AdvancedInventory extends Inventory {
    private equippedItem: Item | null;

    constructor() {
        super();
        this.equippedItem = null;
    }

    equipItem(itemName: string): boolean {
        const item = this.getItem(itemName);
        if (!item) return false;
        
        this.equippedItem = item;
        return true;
    }

    combineItems(item1: string, item2: string): Item | null {
        // Lógica para combinar ítems
        return null;
    }

    getEquippedItem(): Item | null {
        return this.equippedItem;
    }
}  