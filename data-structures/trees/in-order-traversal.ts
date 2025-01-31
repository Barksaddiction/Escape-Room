class Node1 {
  value: number
  left: Node1 | null
  right: Node1 | null

  constructor(value: number) {
    this.value = value
    this.left = null
    this.right = null
  }
}

class BinaryTree {
  root: Node1 | null

  constructor() {
    this.root = null
  }

  inOrderTraversal(node: Node1 | null = this.root, values: number[] = []) {
    if (!node) return values;

    this.inOrderTraversal(node.left, values)
    values.push(node.value)
    this.inOrderTraversal(node.right, values)

    return values
  }
}

const tree = new BinaryTree()
tree.root = new Node1(1)
tree.root.right = new Node1(3)
tree.root.left = new Node1(2)

console.log(tree.inOrderTraversal())