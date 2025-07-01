import { Item } from './Item';

export class Inventory {
  private items: Item[];

  constructor() {
    this.items = [];
  }

  addItem(item: Item): void {
    this.items.push(item);
  }

  removeItem(itemName: string): Item | null {
    const index = this.items.findIndex(i => i.name.toLowerCase() === itemName.toLowerCase());
    if (index === -1) return null;
    return this.items.splice(index, 1)[0];
  }

  getItem(itemName: string): Item | null {
    return this.items.find(i => i.name.toLowerCase() === itemName.toLowerCase()) || null;
  }

  listItems(): string[] {
    return this.items.map(i => i.name);
  }

  // ✅ Nuevo: requerido por Player.ts
  use(itemName: string): Item | null {
    // Si solo se quiere "usar" sin remover, podés retornar directamente el item
    return this.getItem(itemName);
  }
}


