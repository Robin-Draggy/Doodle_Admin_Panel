import type { IRoute } from "src/interfaces/route.interface";
import { privateRoutes } from "./private.routes";
// import { commonRoutes } from "./common.routes";
// import { getToken } from "src/utilities/helpers";


export const appRoutes = (): IRoute[] => {
    // const token = getToken();
    // if(token) {
    //     return privateRoutes;
    // }
    return privateRoutes;
}