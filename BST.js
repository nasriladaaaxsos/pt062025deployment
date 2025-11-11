import Queue from './Queue.js'; 


class Node {

    constructor(data) {
        this.data = data;
        this.left = null;
        this.right = null;
        console.log("node");
    }


}

class BST {

    constructor() {
        this.root = null;
        console.log("-------");
    }


    insert(data) {
        var newnode = new Node(data);
        if (this.root === null) {
            this.root = newnode;
        }
        else {
            this.insertnode(this.root, newnode);
        }
    }

    insertnode(node, newnode) {
        if (newnode.data < node.data) {
            if (node.left === null) {
                node.left = newnode;
            }
            else {
                this.insertnode(node.left, newnode);
            }
        }
        else { // value of new node is larger than root data ist time
            if (node.right === null) {
                node.right = newnode;
            }
            else {
                // if right is not null recur until
                // null is found
                this.insertnode(node.right, newnode);
            }
        }
    }


    getRootNode() {
        return this.root;
    }

    getMinValue() {
        if (this.root === null) {
            return null;
        }
        else {
            return this.getminValueNode(this.root);
        }
    }

    getminValueNode(node) {
        if (node.left === null) {
            return node;
        }
        else {
            return this.getminValueNode(node.left);
        }
    }

    getMaxValue() {
        if (this.root === null) {
            return null;
        }
        else {
            return this.getMxValueNode(this.root);
        }
    }

    getMxValueNode(node) {
        if (node.right === null) {
            return node;
        }
        else {
            return this.getMxValueNode(node.right);
        }
    }

    // Performs preorder traversal of a tree   
    preorder(node) {
        if (node !== null) {
            console.log("Nasri" + node.data);
            this.preorder(node.left);
            this.preorder(node.right);
        }
    }

    // Performs inorder traversal of a tree
    inorder(node) {
        if (node !== null) {
            this.inorder(node.left);
            console.log(node.data);
            this.inorder(node.right);
        }
    }

    // Performs postorder traversal of a tree
    postorder(node) {
        if (node !== null) {
            this.inorder(node.left);
            this.inorder(node.right);
            console.log(node.data);
        }
    }

    //Breadth First Search
    BFS(root){
        console.log("NasriLadaa");
        if (root == null){
            return;
        }

        var queue = new Queue()
        queue.enqueue(root)

        while (!queue.isEmpty()) {
            var currentNode = queue.dequeue();
            console.log("Node "+currentNode.data);

            if (currentNode.left != null) {
                queue.enqueue(currentNode.left)
            }

            if (currentNode.right != null) {
                queue.enqueue(currentNode.right)
            }

            
        }
        
    }

}

var BinarySearchTree = new BST();

BinarySearchTree.insert(100);
BinarySearchTree.insert(200);
BinarySearchTree.insert(30);
BinarySearchTree.insert(10);
BinarySearchTree.insert(35);
BinarySearchTree.insert(150);
BinarySearchTree.insert(300);
var rootvalue = BinarySearchTree.getRootNode();
console.log("-------" + JSON.stringify(rootvalue));

console.log("Min Value " + BinarySearchTree.getMinValue().data);
console.log("Max Value " + BinarySearchTree.getMaxValue().data);
//BinarySearchTree.preorder(BinarySearchTree.getRootNode());

//BinarySearchTree.inorder(BinarySearchTree.getRootNode());

BinarySearchTree.BFS(rootvalue);