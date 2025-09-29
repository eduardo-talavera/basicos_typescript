/**
 *
 * -------------------
 * DECORADORES
 * --------------------
 * Los decoradores sirven para extender la funcionalidad de una clase o modulo
 * Solo se pueden usar en clases, metodos, propiedades de clase y accersors.
 */
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
// Decorador normal
function Repository(target) {
    // este decorador agregara metodos
    target.prototype.users = [];
    target.prototype.create = function (entity) {
        target.prototype.users.push(entity);
    };
}
// Decorador Factory
function Api({ endpoint }) {
    return function (target) {
        console.log('https://api' + endpoint);
    };
}
//Decorador @Component extendido (estilo mini-framework)
function Component({ selector, template }) {
    return function (constructor) {
        return class extends constructor {
            constructor(...args) {
                super(...args);
                const element = document.getElementById(selector);
                if (!element) {
                    throw new Error(`Elemento con id "${selector}" no encontrado`);
                }
                // Renderización de plantilla simple
                let rendered = template;
                // Buscamos expresiones tipo {{ users.list }}
                const matches = template.match(/{{\s*([\w\d\.\[\]]+)\s*}}/g);
                if (matches) {
                    matches.forEach((match) => {
                        const key = match.replace(/{{\s*|\s*}}/g, '');
                        // Acceso seguro usando reduce
                        const value = key.split('.').reduce((acc, curr) => acc?.[curr], this);
                        if (Array.isArray(value)) {
                            // Renderiza array como <li>
                            rendered = rendered.replace(match, value.map((user) => `<li>name: ${user.name} - age: ${user.age}</li>`).join(''));
                        }
                        else {
                            rendered = rendered.replace(match, value ?? '');
                        }
                    });
                }
                element.innerHTML = rendered;
            }
        };
    };
}
let UserRepository = class UserRepository {
};
UserRepository = __decorate([
    Repository
], UserRepository);
export { UserRepository };
let UserEndpoint = class UserEndpoint {
};
UserEndpoint = __decorate([
    Api({ endpoint: '/users' })
], UserEndpoint);
export { UserEndpoint };
const endpoint = new UserEndpoint();
const user = new UserRepository();
user.create({ name: 'Eduardo', age: 31 });
user.create({ name: 'Jose', age: 33 });
user.create({ name: 'Ivan', age: 28 });
console.log(user.users);
let userList = class userList {
    title = 'Lista de Usuarios';
    users = {
        list: user.users
    };
};
userList = __decorate([
    Component({
        selector: 'userList',
        template: `
    <h2>{{ title }}</h2>
    <ul>
      {{ users.list }}
    </ul>
  `
    })
], userList);
new userList();
// @Component({
//   selector: 'sendButton',
//   template: `
//    <button>{{ label }}</button>
//   `
// })
// class Button {
//  label: string = 'Send'
// }
// new Button();
/**
 * ---------------------------------------
 *   2. Decoradores de metodo
 * ---------------------------------------
 */
const ul = document.createElement('ul');
const users = [
    { name: 'Jaime' },
    { name: 'Catrina' },
    { name: 'Alfonso' }
];
function Confirm(message) {
    return function (target, // prototype de la funcion 
    key, // nombre de la funcion
    descriptor // descripcion de la funcion
    ) {
        const original = descriptor.value;
        descriptor.value = function (...args) {
            if (window.confirm(message)) {
                return original.apply(this, args);
            }
            return null;
        };
    };
}
export class UI {
    removeElement(element) {
        element.remove();
    }
}
__decorate([
    Confirm('Este elemento sera eliminado estas seguro?')
], UI.prototype, "removeElement", null);
const ui = new UI();
users.forEach(user => {
    const li = document.createElement('li');
    li.addEventListener('click', () => {
        ui.removeElement(li);
    });
    li.textContent = user.name;
    ul.appendChild(li);
});
document.body.appendChild(ul);
/**
 * ---------------------------------------
 *   3. Decoradores de propiedades
 * ---------------------------------------
 */
function Capitalize() {
    return function (target, key) {
        let value = target[key];
        console.log(target, key);
        const getter = function () {
            return value;
        };
        function capitalize(word) {
            return word[0].toUpperCase() + word.slice(1);
        }
        const setter = function (data) {
            value = capitalize(value);
        };
        Object.defineProperty(target, key, {
            get: getter,
            set: setter,
            enumerable: true,
            configurable: true
        });
    };
}
export class Post {
    title = 'eduardo';
}
__decorate([
    Capitalize()
], Post.prototype, "title", void 0);
const post = new Post();
console.log(post.title);
/**
 * ---------------------------------------
 *   2. Decoradores de parametros
 * ---------------------------------------
 */
//# sourceMappingURL=decoradores.js.map