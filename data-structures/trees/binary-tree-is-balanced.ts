class Node1s{
  value: number
  left: Node1 | null
  right: Node1 | null

  constructor(value: number) {
      this.value = value
      this.left = null
      this.right = null
  }
}

class BinaryTrees {
  root: Node1 | null

  constructor() {
      this.root = null
  }

  height(node: Node1 | null = this.root): number {
      if (!node) return 0
      return Math.max(this.height(node.left), this.height(node.right)) + 1
  }

  isBalanced(node: Node1 | null = this.root): boolean {
      if (!node) return true
      const leftHeight = this.height(node.left)
      const rightHeight = this.height(node.right)
      return Math.abs(leftHeight - rightHeight) <= 1 && this.isBalanced(node.left) && this.isBalanced(node.right)
  }
}

const trees = new BinaryTree()
tree.root = new Node1(1)
tree.root.right = new Node1(3)
tree.root.left = new Node1(2)

console.log(tree.isBalanced())