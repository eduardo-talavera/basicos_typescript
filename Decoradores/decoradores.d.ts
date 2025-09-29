/**
 *
 * -------------------
 * DECORADORES
 * --------------------
 * Los decoradores sirven para extender la funcionalidad de una clase o modulo
 * Solo se pueden usar en clases, metodos, propiedades de clase y accersors.
 */
/**
 * ---------------------------------------
 *   1. Decoradores de clase
 * ---------------------------------------
 */
export interface UserRepository {
    users: User[];
    create(entity: object): void;
}
export type User = {
    name: string;
    age: number;
};
export declare class UserRepository {
}
export declare class UserEndpoint {
}
export declare class UI {
    removeElement(element: HTMLElement): void;
}
export declare class Post {
    title: string;
}
/**
 * ---------------------------------------
 *   2. Decoradores de parametros
 * ---------------------------------------
 */
//# sourceMappingURL=decoradores.d.ts.map