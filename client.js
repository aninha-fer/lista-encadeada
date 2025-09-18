// client.js
import http from "http";
import { LinkedList } from "./linked-list/linked-list.js";

const options = {
  hostname: "localhost",
  port: 3000,
  path: "/",
  method: "GET",
};

const req = http.request(options, (res) => {
  console.log("Conectado ao servidor.");
  /* 4) Crie uma lista encadeada vazia aqui */
  const nova = new LinkedList();

  res.on("data", (chunk) => {
    /* 5) Utilize o método add para guardar cada chunk na lista encadeada */
    // O chunk vem como um Buffer, convertemos para string.
    nova.add(chunk.toString());
    console.log(`Dado recebido: ${chunk}\n`);
  });

  // O evento 'end' é o lugar certo para manipular a lista completa!
  res.on("end", () => {
    console.log("\n--- Transmissão finalizada. Processando a lista... ---\n");

    /* 10) Utilize o método getAt para mostrar o que existe nos índices 3 e 20 */
    console.log("Valor no índice 3:", nova.getAt(3)); 
    console.log("Valor no índice 20:", nova.getAt(20)); 
    /* 11) Utilize o método getSize para mostrar o tamanho da lista encadeada */
    console.log("Tamanho da lista:", nova.getSize()); 
    /* 12) Utilize o método search para mostrar o primeiro índice da cor "verde" */
    console.log("Primeiro índice da cor 'verde':", nova.search("verde")); 
    /* 13) Utilize o método searchLast para mostrar o último índice da cor "verde" */
    console.log("Último índice da cor 'verde':", nova.searchLast("verde")); 
    /* 14) Utilize o método removeAt para remover o elemento de índice 2 */
    console.log("Removido o elemento do índice 2:", nova.removeAt(2)); 
    /* 15) Utilize o método pop para remove o último elemento mostre o que foi removido */
    console.log("Removido o último elemento com pop:", nova.pop()); 
    /* 16) Utilize o método toArray para mostrar a lista encadeada como um vetor */
    console.log("Lista final em formato de vetor:", nova.toArray());
  });
});

req.on("error", (e) => {
  console.error(`Problema com a requisição: ${e.message}`);
});

req.end();