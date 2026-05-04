import type { IUser } from "../../../types/IUSER";
import { saveUser } from "../../../utils/localStorage";
import { navigate } from "../../../utils/navigate";

const form = document.getElementById("login-form") as HTMLFormElement;
const inputEmail = document.getElementById("email") as HTMLInputElement;
const inputPassword = document.getElementById("password") as HTMLInputElement;

form.addEventListener("submit", (e: SubmitEvent) => {

    e.preventDefault();

    const valueEmail = inputEmail.value;
    const valuePassword = inputPassword.value;

    const users: IUser[] = JSON.parse(localStorage.getItem("users") || "[]");

    const userFound = users.find(
        (user) =>
            user.email === valueEmail && user.password === valuePassword
    );

    if (!userFound) {
        alert("Credenciales incorrectas");
        return;
    }

    saveUser(userFound);

    if (userFound.rol === "admin") {
        navigate("/src/pages/admin/home/home.html");
    } else {
        navigate("/src/pages/client/home/home.html");
    }
});

const linkRegister = document.getElementById("go-register") as HTMLAnchorElement;

linkRegister?.addEventListener("click", () => {
    navigate("/src/pages/auth/registro/registro.html");

});