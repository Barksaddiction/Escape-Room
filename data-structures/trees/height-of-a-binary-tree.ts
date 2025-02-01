class Node4 {
    value: number 
    left: Node1 | null
    right: Node1 | null 

    constructor(value: number) {
        this.value = value 
        this.left = null
        this.right = null 
    }
}

class binaryTree5 {
    root: Node1 | null 

    constructor() {
        this.root = null 
    }

    height(node: Node1 | null = this.root): number {
        if (!node) return 0 
        return Math.max(this.height(node.left), this.height(node.right)) + 1
    }
}

const tree2 = new binaryTree() 
tree.root = new Node1(1) 
tree.root.left = new Node1(3)
tree.root.right = new Node1(2)

console.log(tree.height()) 