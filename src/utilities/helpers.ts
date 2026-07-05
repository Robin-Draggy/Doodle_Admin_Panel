// Retrieve the token from local storage
export const getToken = (): string => {
    return localStorage.getItem("token") as string;
}