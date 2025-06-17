export class Item {
  name: string
  

  constructor(name: string) {
    this.name = name
   
  }
  use() {
    console.log(`${this.name} was used`);
  }
}

