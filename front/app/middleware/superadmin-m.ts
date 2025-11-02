import { jwtDecode } from "jwt-decode";

interface IjwtDecode {
    role: string;
    id: string;
    iat: number;
    exp: number;
}

export default defineNuxtRouteMiddleware((to, from) => {
    const token = useCookie('AccessToken').value;
    try {
        if (!token) {
            return navigateTo('/login');
        }
        const decoded = jwtDecode<IjwtDecode>(token);
        if (decoded?.role !== 'superadmin') {
            return navigateTo('/login');
        }
    } catch (error) {
        console.log(error);
        return navigateTo('/login');
    }
})
