import type { IUser } from "../../../types/IUSER";
import { navigate } from "../../../utils/navigate";

const form = document.querySelector("#registerForm") as HTMLFormElement;

form.addEventListener("submit", (e) => {

    e.preventDefault();

    const email = (document.querySelector("#email") as HTMLInputElement).value;
    const password = (document.querySelector("#password") as HTMLInputElement).value;
    const rol = (document.querySelector("#rol") as HTMLSelectElement).value;

    const newUser: IUser = {
        email,
        password,
        rol: rol as "admin" | "client"
    };

    const users: IUser[] = JSON.parse(localStorage.getItem("users") || "[]");

    const userExists = users.some(user => user.email === email);

    if (userExists) {
        alert("El usuario ya existe");
        return;
    }

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Usuario registrado correctamente");

    // form.reset(); //No se usa porque se redirige a login.html

    navigate("/src/pages/auth/login/login.html");

});

const linkLogin = document.getElementById("go-login") as HTMLAnchorElement;

linkLogin?.addEventListener("click", () => {
    navigate("/src/pages/auth/login/login.html");

});