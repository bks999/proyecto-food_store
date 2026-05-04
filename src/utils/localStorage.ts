import type { IUser } from "../../src/types/IUSER";

export const saveUser = (user: IUser) => {
    const parseUser = JSON.stringify(user);
    localStorage.setItem("userData", parseUser);
};
export const getUser = () => {
    return localStorage.getItem("userData");
};
export const removeUser = () => {
    localStorage.removeItem("userData");
};