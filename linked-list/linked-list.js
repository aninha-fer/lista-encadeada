import { Node } from "./node.js";

export class LinkedList {
  constructor() {
    this.head = null;
    this.size = 0;
  }

  add(value) {
    this.size++;
    let nextNode = new Node(value);

    if (this.head === null) {
      this.head = nextNode;
      return;
    }

    let latestNode = this.head;
    while (latestNode.next !== null) {
      latestNode = latestNode.next;
    }
    latestNode.next = nextNode;
  }

  pop() {
    let latestNode = this.head;

    if (this.head === null) {
      return null;
    } else if (this.head.next === null) {
      const value = this.head.value;
      this.head = null;
      return value;
    }

    while (latestNode.next.next !== null) {
      latestNode = latestNode.next;
    }

    const value = latestNode.next.value;
    latestNode.next = null;
    return value;
  }

  print() {
    let valuesToPrint = "";
    let latestNode = this.head;
    while (latestNode !== null) {
      const comma = latestNode.next ? ", " : "";
      valuesToPrint += `${latestNode.value}${comma}`;
      latestNode = latestNode.next;
    }
    console.log(valuesToPrint);
  }

  getAt(index) {
    if (index < 0 || this.head === null) {
      return null;
    }

    let x = this.head;
    let contador = 0;
    while (x !== null) {
      if (contador === index) {
        return x.value; 
      }

      x = x.next;
      contador++;
    }
    return x;
    
  }

  getSize() {
    let tamanho = 0;
    let ultimoItem = this.head;
    while (ultimoItem.next !== null) {
      tamanho++;
      ultimoItem = ultimoItem.next;
    }
    return tamanho;
  }

  removeAt(index) {
    let removedNode;

    if (index === 0) {
      removedNode = this.head;
      this.head = this.head.next;
    } else {
      let previousNode = this.head;
      for (let i = 0; i < index - 1; i++) {
        previousNode = previousNode.next;
      }

      removedNode = previousNode.next;
      previousNode.next = removedNode.next;
    }

    this.size--;
    return removedNode.value;
  }

  search(value) {
    let x = this.head;
    let indice = 0;
    while (x !== null) {
      if (x.value === value) {
        return indice; 
      }

      x = x.next;
      indice++;
    }
    return -1
  }

  searchLast(value) {
    let x = this.head;
    let indice = 0;
    let contador = -1;
    while (x !== null) {
      if (x.value === value) {
        contador = indice;
      }

      x = x.next;
      indice++;
    }
    return contador;
  }

  toArray() {
    const array = [];
    let x = this.head;

    while (x !== null) {
      array.push(x.value);
      x = x.next;
    }

    return array;
  }
}
