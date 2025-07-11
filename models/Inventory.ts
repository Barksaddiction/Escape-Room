import { Item } from './Item';

export class Inventory {
  private items: Item[];
  private readonly maxCapacity: number;

  
  
  
  constructor(maxCapacity: number = 10) {
    this.items = [];
    this.maxCapacity = maxCapacity;
  }

  
  addItem(item: Item): boolean {
    if (this.items.length >= this.maxCapacity) {
      console.log(`❌ Inventario lleno (max ${this.maxCapacity} ítems)`);
      return false;
    }

    this.items.push(item);
    console.log(`✅ ${item.name} añadido al inventario`);
    return true;
  }

 
  removeItem(itemName: string): Item | null {
    const index = this.findItemIndex(itemName);
    if (index === -1) {
      console.log(`❌ "${itemName}" no encontrado en el inventario`);
      return null;
    }
    
    const [removedItem] = this.items.splice(index, 1);
    console.log(`🗑️ ${removedItem.name} removido del inventario`);
    return removedItem;
  }

 
  getItem(itemName: string): Item | null {
    const index = this.findItemIndex(itemName);
    return index !== -1 ? this.items[index] : null;
  }

  
  listItems(): string[] {
    return this.items.map(item => item.name);
  }

 
  useItem(itemName: string): boolean {
    const item = this.getItem(itemName);
    if (!item) return false;

    console.log(`🔨 Usando ${item.name}: ${item.description}`);
    return true;
  }

 
  hasItem(itemName: string): boolean {
    return this.findItemIndex(itemName) !== -1;
  }

  getInventoryInfo(): { 
    capacity: number, 
    used: number, 
    items: { name: string, type: string }[] 
  } {
    return {
      capacity: this.maxCapacity,
      used: this.items.length,
      items: this.items.map(item => ({
        name: item.name,
        type: item.type
      }))
    };
  }

 
  private findItemIndex(itemName: string): number {
    return this.items.findIndex(
      i => i.name.toLowerCase() === itemName.toLowerCase()
    );
  }
}

