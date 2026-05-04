import { checkAuthUser, logout } from "../../../utils/auth";

const buttonLogout = document.getElementById("logoutButton") as HTMLButtonElement;
buttonLogout?.addEventListener("click", () => {
    logout();
});

const goCatalog = document.getElementById("goCatalog") as HTMLButtonElement
const goCart = document.getElementById("goCart") as HTMLButtonElement

goCatalog?.addEventListener("click", () => {
    window.location.href = "/src/pages/store/home/home.html"
})

goCart?.addEventListener("click", () => {
    window.location.href = "/src/pages/store/cart/cart.html"
})

const initPage = () => {
    console.log("inicio de pagina");
    checkAuthUser(
    "/src/pages/auth/login/login.html",
    "/src/pages/admin/home/home.html",
    "client"
    );
};
initPage();