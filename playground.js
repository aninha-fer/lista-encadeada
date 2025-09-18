import { LinkedList } from "./linked-list/linked-list.js";

const linkedList = new LinkedList();
linkedList.add(1);
linkedList.add(2);
linkedList.add(3);
linkedList.add(3);
linkedList.add(3);
linkedList.add(5);

// console.log(linkedList.getAt(1));
console.log(linkedList.toArray());