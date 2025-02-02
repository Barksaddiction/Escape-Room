class Node1d {
    value: number 
    left: Node1 | null
    rigth: Node1 | null 

    constructor(value: number) {
        this.value = value 
        this.left = null
        this.rigth = null 
    }

}

class binaryTreed{
    root: Node1 | null

    constructor() {
        this.root = null 
    }

    isBinarySearchTree(node: Node1 | null = this.root): boolean {
        if(!node) return true 
        if(node.left && node.left.value > node.value) return false 
        if(node.rigth && node.rigth.value < node.value) return false 
        return this.isBinarySearchTree(node.left) && this.isBinarySearchTree(node.rigth)
    }
}

const treed = new binaryTree() 
tree.root = new Node1(1) 
tree.root.left = new Node1(3)
tree.root.rigth = new Node1(2) 

console.log(tree.isBinarySearchTree())