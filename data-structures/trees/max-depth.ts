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

class binaryTree {
    root: Node1 | null

    constructor() {
        this.root = null 
    }

    insert(value:number): void {
        if (this.root === null) {
            this.root = new Node1(value) 
            } else {
                this._insertRecursive(this.root, value) 
            }
    }


    private _insertRecursive(currentNode: Node1, value: number): void {
        if(currentNode.left === null) {
            currentNode.left = new Node1(value) 
        } else if (currentNode.right === null) {
            currentNode.right = new Node1(value) 
        } else {
            const leftDepth = this._getDepthRecursive(currentNode.left)
            const rightDepth = this._getDepthRecursive(currentNode.right)
            if (leftDepth <= rightDepth) {
                this._insertRecursive(currentNode.left, value) 
            } else {
                this._insertRecursive(currentNode.right, value) 
            }
        }
    }
    maxDepth(): number {
        return this._getDepthRecursive(this.root) 
    }
    private _getDepthRecursive(currentNode: Node1 | null  ): number {
        if (currentNode === null) {
            return 0 
        }
        const leftDepth = this._getDepthRecursive(currentNode.left) 
        const rightDepth = this._getDepthRecursive(currentNode.right) 
        return Math.max(leftDepth, rightDepth) + 1 
    }
}

const tree = new binaryTree()
tree.insert(3)
tree.insert(9)
tree.insert(20)
tree.insert(15)
tree.insert(7)

const maxDepth = tree.maxDepth()
console.log("The maximum depth of the tree is:", maxDepth)