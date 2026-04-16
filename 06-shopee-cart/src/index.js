import * as cartService from "./services/cart.js";
import createItem from "./services/item.js";

const myCart = [];
const myWhishList = [];

console.log("Welcome to the your Shopee Cart!");

// criando dois itens
const item1 = await createItem("miniatura skyline R34", 288, 1);
const item2 = await createItem("lego technic carro ferrari SF-24 F1", 162.99, 3);

// wishlist (mantido simples)
myWhishList.push(item1);
myWhishList.push(item2);

// adicionei dois itens ao carrinho
await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);

await cartService.removeItem(myCart, item2);
await cartService.removeItem(myCart, item2);

// exibir carrinho (SEM subtotal)
await cartService.displaycart(myCart);

// total final
await cartService.calculateTotal(myCart);