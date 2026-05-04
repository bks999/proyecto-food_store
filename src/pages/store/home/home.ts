import { getCategorias, PRODUCTS } from "../../../data/data";
import { navigate } from "../../../utils/navigate";
import type { CartItem, Product } from "../../../types/product"

const container = document.querySelector("#contenedor-productos") as HTMLElement
const inputBusqueda = document.querySelector("#buscarProducto") as HTMLInputElement
const listaCategorias = document.querySelector("#lista-categorias") as HTMLElement
const user = JSON.parse(localStorage.getItem("userData") || "{}")

function getCart(){
    const cart = localStorage.getItem(`cart_${user.email}`)

    return cart ? JSON.parse(cart) : []
}

function renderProducts(productos:Product[]) {

    const cart = getCart()
    
    container.innerHTML = "";

    productos.forEach(producto => {
        const itemCart = cart.find((item:CartItem)=> item.product.id === producto.id)
        const cantidadEnCarrito = itemCart ? itemCart.cantidad : 0
        const sinStock = cantidadEnCarrito >= producto.stock
        const card = document.createElement("article");

        card.classList.add("producto");

        card.innerHTML = `
            <img src="/src/assets/images/${producto.imagen}" alt="${producto.nombre}">
            <h3>${producto.nombre}</h3>
            <p>${producto.descripcion}</p>
            <p>$${producto.precio}</p>
            
            <button 
                class="btn-agregar producto__btn" 
                data-id="${producto.id}"
                ${sinStock ? "disabled" : ""}
            >
                ${sinStock ? "Sin stock" : "Agregar"}
            </button>
            `;

        container.appendChild(card);

    });

}

renderProducts(PRODUCTS)

document.addEventListener("click",(event)=>{

    const target = event.target as HTMLElement

    if(target.classList.contains("btn-agregar")){

        const id = Number(target.dataset.id)

        addToCart(id)

    }

})


function addToCart(productId:number) {

    const cart = getCart()
    const product = PRODUCTS.find(p => p.id === productId)

    if(!product) return

    const existe = cart.find((item:CartItem) => item.product.id === productId)
    // cantidad actual en carrito
    const cantidadActual = existe ? existe.cantidad : 0

    if(cantidadActual >= product.stock){
        alert("No hay más stock disponible")
        return
    }

    if(existe){
        existe.cantidad++
    } else {
        cart.push({
            product,
            cantidad:1
        })
    }

    localStorage.setItem(`cart_${user.email}`, JSON.stringify(cart))
    renderProducts(PRODUCTS)
}

inputBusqueda.addEventListener("input", () => {

    const texto = inputBusqueda.value.toLowerCase().trim()

    if(texto === ""){
        renderProducts(PRODUCTS)
        return
    }

    const filtrados = PRODUCTS.filter(producto =>
        producto.nombre.toLowerCase().includes(texto)
    )

    if(filtrados.length === 0){
        container.innerHTML = "<p>No se encontraron productos</p>"
        return
    }

    renderProducts(filtrados)

})

function renderCategorias(){

    const categorias = getCategorias()
    const liTodos = document.createElement("li")
    liTodos.textContent = "Todos"

    liTodos.addEventListener("click", () => {
        renderProducts(PRODUCTS)
    })

    listaCategorias.appendChild(liTodos)

    categorias.forEach(cat => {
        const li = document.createElement("li")
        li.textContent = cat.nombre
        li.addEventListener("click", () => {
            const filtrados = PRODUCTS.filter(producto =>
                producto.categorias.some(c => c.nombre === cat.nombre)
            )
            renderProducts(filtrados)
        })

        listaCategorias.appendChild(li)
    })
}

renderCategorias()

const linkCart = document.getElementById("go-cart") as HTMLAnchorElement;

linkCart?.addEventListener("click", () => {
    navigate("/src/pages/store/cart/cart.html");
});

const logoutBtn = document.querySelector("#logout") as HTMLAnchorElement

logoutBtn?.addEventListener("click", (e) => {

    e.preventDefault()

    localStorage.removeItem("userData")

    window.location.href = "/index.html"

})