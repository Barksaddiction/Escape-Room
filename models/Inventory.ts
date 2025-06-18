import { Item } from './Item'

export class Inventory {
  private items: Item[] = []

  add(item: Item): void {
    this.items.push(item)
    console.log(`${item.name} added to inventory.`)
  }

  use(itemName: string): Item | undefined {
    const index = this.items.findIndex(i => i.name === itemName)
    if (index !== -1) {
      const [item] = this.items.splice(index, 1)
      console.log(`${item.name} used from inventory.`)
      return item
    }
    return undefined
  }

  list(): void {
    if (this.items.length === 0) {
      console.log("Inventory is empty.")
    } else {
      console.log("Inventory items:")
      this.items.forEach(item => console.log(`- ${item.name}`))
    }
  }
}
