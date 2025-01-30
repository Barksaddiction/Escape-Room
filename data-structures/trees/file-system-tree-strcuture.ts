class Tree {
    name: string 
    children: Tree [] 
    constructor(name: string) {
        this.name = name 
        this.children = []
    }
}

class FileSystemTree {
    root: Tree
    constructor() {
        this.root = new Tree ("/") 
    }

    add(path: string): void {
        let pathArr = path.split("/")
        let current = this.root 
        for (let i = 1; i < pathArr.length; i++) {
            let found = false 
            for (let j = 0; j < current.children.length; j++ ) {
            if (current.children[j].name === pathArr[i]) {
                current = current.children[j] 
                found = true 
                break 
            }
        }
        if(!found) {
            let newNode = new Tree(pathArr[i])
            current.children.push(newNode) 
            current = newNode 
        }
    
    }
}

print(): void {
this.printHelper(this.root, "")
}

printHelper(node: Tree, indent: string): void {
    console.log(indent + node.name) 
    for( let i = 0; i < node.children.length; i++) {
        this.printHelper(node.children[i], indent + " ")
    }
}
}

let fs = new FileSystemTree()
fs.add("/home/user1/file1.txt")
fs.add("/home/user1/file2.txt")
fs.add("/home/user2/file3.txt")
fs.add("/home/user2/file4.txt")
fs.add("/etc/file5.txt")
fs.add("/etc/file6.txt")
fs.print()