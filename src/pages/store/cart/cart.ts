import { navigate } from "../../../utils/navigate"
import { PRODUCTS } from "../../../data/data"
import type { CartItem } from "../../../types/product"
import type { ICategoria } from "../../../types/category"

const totalElement = document.querySelector("#total")
const emptyCart = document.querySelector("#empty-cart")
const summary = document.querySelector(".cart-summary")
const user = JSON.parse(localStorage.getItem("userData") || "{}")

// Recupera los datos
function getCart(): CartItem[]{
    
    const cart = localStorage.getItem(`cart_${user.email}`)
    
    return cart ? JSON.parse(cart) : []
}

// Render del carrito
function renderCart(){
    const container = document.querySelector("#cart-container") as HTMLElement

    if(!container) return
    
    const cart = getCart()
    
    container.innerHTML = ""
    
    emptyCart?.classList.add("hidden")
    summary?.classList.add("hidden")
    
    if(!cart.length){     
        emptyCart?.classList.remove("hidden")
        return
    }
    
    summary?.classList.remove("hidden")
    
    cart.forEach((item)=>{
        const div = document.createElement("div")
        const categorias = item.product.categorias
        .map((cat:ICategoria) => cat.nombre)
        .join(", ")
        const subtotal = item.product.precio * item.cantidad

        div.classList.add("cart-item")

        div.innerHTML = `
            <div class="cart-info">
                <p>${item.product.nombre}</p>
                <p>${categorias}</p>
                <p>Subtotal: $${subtotal}</p>
            </div>
            <div class="cart-controls">
                <div class="cantidad">
                    <button class="btn-restar" data-id="${item.product.id}">-</button>
                    <span>${item.cantidad}</span>
                    <button class="btn-sumar" data-id="${item.product.id}" 
                    ${item.cantidad >= item.product.stock ? "disabled" : ""}>+</button>
                </div>
                <button class="btn-eliminar" data-id="${item.product.id}">Eliminar</button>
            </div>
        `
        container.appendChild(div)
    })

    calculateTotal(cart)
}

document.addEventListener("DOMContentLoaded", () => {
    renderCart()
})

document.addEventListener("click",(event)=>{

    const target = event.target as HTMLElement

    if(target.classList.contains("btn-sumar")){
        const id = Number(target.dataset.id)
        sumarProducto(id)
    }

    if(target.classList.contains("btn-restar")){
        const id = Number(target.dataset.id)
        restarProducto(id)
    }

    if(target.classList.contains("btn-eliminar")){
        const id = Number(target.dataset.id)
        eliminarProducto(id)
    }

    if (target.id === "go-home") {
        navigate("/src/pages/store/home/home.html");
    }

})

function sumarProducto(productId:number){

    const cart = getCart()
    const item = cart.find((i)=> i.product.id === productId)
    const product = PRODUCTS.find(p => p.id === productId)

    if(!item || !product) return

    if(item.cantidad >= product.stock){
        alert("No hay más stock disponible")
        return
    }

    item.cantidad++

    localStorage.setItem(`cart_${user.email}`, JSON.stringify(cart))

    renderCart()
}

function restarProducto(productId:number){

    const cart = getCart()

    const item = cart.find((i)=> i.product.id === productId)

    if(item){

        item.cantidad--

        if(item.cantidad <= 0){
            eliminarProducto(productId)
            return
        }
    }

    localStorage.setItem(`cart_${user.email}`, JSON.stringify(cart))

    renderCart()
}

function eliminarProducto(productId:number){

    let cart = getCart()

    cart = cart.filter((item)=> item.product.id !== productId)

    localStorage.setItem(`cart_${user.email}`, JSON.stringify(cart))

    renderCart()
}

// Calcula el total de la compra
function calculateTotal(cart:CartItem[]){
    
    const total = cart.reduce((acc,item) => {

        return acc + item.product.precio * item.cantidad

    },0)

    if(totalElement){

        totalElement.textContent = `Total: $${total}`
    }
}

const btnVaciar = document.querySelector("#vaciar-carrito")

btnVaciar?.addEventListener("click",()=>{

    localStorage.removeItem(`cart_${user.email}`)

    renderCart()

})

const logoutBtn = document.querySelector("#logout") as HTMLAnchorElement

logoutBtn?.addEventListener("click", (e) => {

    e.preventDefault()

    localStorage.removeItem("userData")

    window.location.href = "/index.html"

})