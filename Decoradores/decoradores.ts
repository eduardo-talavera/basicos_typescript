/**
 * 
 * -------------------
 * DECORADORES
 * --------------------
 * Los decoradores sirven para extender la funcionalidad de una clase o modulo
 * Solo se pueden usar en clases, metodos, propiedades de clase y accersors. 
 */

// Tipos de decoradores
// Decorator: solo reciben el target
// Decorator Factories: reciben parametros

/**
 * ---------------------------------------
 *   1. Decoradores de clase
 * ---------------------------------------
 */

// Los decoradores de clase se ejecuatan antes de instanciar la clase
// hay que implementarlos con cuidado, porque pueden modificar toda la funcionalidad de una clase
export interface UserRepository {
  users: User[];
  create(entity: object): void
}

export type User = {
  name: string;
  age: number;
}

// Decorador normal
function Repository(target: Function) {
  // este decorador agregara metodos
  target.prototype.users = [];

  target.prototype.create = function(entity: object) {
    target.prototype.users.push(entity);
  }
}

// Decorador Factory
function Api({ endpoint }: { endpoint: string }) {
  return function (target: Function) {
    console.log('https://api' + endpoint)
  }
}

//Decorador @Component extendido (estilo mini-framework)
function Component({ selector, template }: { selector: string; template: string }) {
  return function <T extends { new (...args: any[]): {} }>(constructor: T) {
    return class extends constructor {
      constructor(...args: any[]) {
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
            const value = key.split('.').reduce((acc: any, curr: string) => acc?.[curr], this);

            if (Array.isArray(value)) {
              // Renderiza array como <li>
              rendered = rendered.replace(match, value.map((user: any) =>
                `<li>name: ${user.name} - age: ${user.age}</li>`
              ).join(''));
            } else {
              rendered = rendered.replace(match, value ?? '');
            }
          });
        }

        element.innerHTML = rendered;
      }
    };
  };
}

@Repository
export class UserRepository {

}

@Api({ endpoint: '/users' })
export class UserEndpoint {

}

const endpoint = new UserEndpoint();

const user = new UserRepository();

user.create({ name: 'Eduardo', age: 31 });
user.create({ name: 'Jose', age: 33 });
user.create({ name: 'Ivan', age: 28 });

console.log(user.users);

@Component({
  selector: 'userList',
  template: `
    <h2>{{ title }}</h2>
    <ul>
      {{ users.list }}
    </ul>
  `
})
class userList {
  public title = 'Lista de Usuarios'
  private users = {
    list: user.users
  };
}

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

function Confirm(message: string) {
  return function(
    target: object, // prototype de la funcion 
    key: string | symbol, // nombre de la funcion
    descriptor: PropertyDescriptor // descripcion de la funcion
  ) {
    const original = descriptor.value;

    descriptor.value = function (...args: any[]) {
      if (window.confirm(message)) {
        return original.apply(this, args);
      }

      return null;
    }
  }

}

export class UI {

  @Confirm('Este elemento sera eliminado estas seguro?')
  removeElement(element: HTMLElement) {
    element.remove();
  }
}

const ui = new UI();

users.forEach(user => {
  const li = document.createElement('li');

  li.addEventListener('click', () => {
    ui.removeElement(li);
  })

  li.textContent = user.name;
  ul.appendChild(li);
})


document.body.appendChild(ul);




/**
 * ---------------------------------------
 *   3. Decoradores de propiedades
 * ---------------------------------------
 */

function Capitalize() {
  return function (target: any, key: string | symbol) {
    let value = target[key]!;

    console.log(target, key)

    const getter = function() {
      return value;
    }

    function capitalize(word: string) {
     return word[0]!.toUpperCase() + word.slice(1);
    }

    const setter = function(data: string) {
      value = capitalize(data);
    }

    Object.defineProperty(target, key, {
      get: getter,
      set: setter,
      enumerable: true,
      configurable: true
    })
  }
}

export class Post {
  @Capitalize()
  title: string = 'eduardo';
}

const post = new Post();

console.log(post.title)







/**
 * ---------------------------------------
 *   2. Decoradores de parametros
 * ---------------------------------------
 */
