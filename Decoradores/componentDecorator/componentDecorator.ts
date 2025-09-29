interface ComponentOptions {
  selector: string;
  template: string;
}

interface ComponentOptions {
  selector: string;
  template: string;
}

interface ComponentOptions {
  selector: string;
  template: string;
}

export function Component({ selector, template }: ComponentOptions) {
  return function <T extends { new(...args: any[]): {} }>(constructor: T) {
    return class extends constructor {
      constructor(...args: any[]) {
        super(...args);

        const host = document.getElementById(selector);
        if (!host) return;

        const container = document.createElement('div');
        container.innerHTML = template.trim();

        // 1️⃣ - Procesar *for
        container.querySelectorAll('[*for]').forEach(node => {
          const forAttr = node.getAttribute('*for');
          if (!forAttr) return;

          const [_, itemName, arrayPath] = forAttr.match(/let\s+(\w+)\s+of\s+([\w\d\.\[\]]+)/) || [];
          if (!itemName || !arrayPath) return;

          const array: any[] = arrayPath.split('.').reduce((acc: any, key: string) => acc?.[key], this);
          if (!Array.isArray(array)) return;

          const parent = node.parentElement!;
          array.forEach(item => {
            const clone = node.cloneNode(true) as HTMLElement;
            clone.removeAttribute('*for');

            // Reemplazo de {{ item.prop }}
            clone.innerHTML = clone.innerHTML.replace(/{{\s*([\w\.]+)\s*}}/g, (_, key) => {
                const val = key.startsWith(itemName + '.')
                ? key.replace(itemName + '.', '').split('.').reduce((a: any, k: string) => a?.[k], item)
                : key.split('.').reduce((a: any, k: string) => a?.[k], this);
              return val ?? '';
            });

            parent.insertBefore(clone, node);
          });

          node.remove();
        });

        // 2️⃣ - Procesar *if
        container.querySelectorAll('[*if]').forEach(node => {
          const condition = node.getAttribute('*if');
          if (!condition) return;

          const value = condition.split('.').reduce((acc: any, k) => acc?.[k], this);
          if (!value) {
            node.remove(); // Si es falsy, lo eliminamos
          } else {
            node.removeAttribute('*if'); // Si es truthy, lo dejamos
          }
        });

        // 3️⃣ - Reemplazo {{ variable }}
        container.innerHTML = container.innerHTML.replace(/{{\s*([\w\.]+)\s*}}/g, (_, key) => {
          const val = key.split('.').reduce((acc: any, k: string) => acc?.[k], this);
          return val ?? '';
        });

        // 4️⃣ - Eventos (click)="handler()"
        container.querySelectorAll('*').forEach(el => {
          Array.from(el.attributes).forEach(attr => {
            const eventMatch = attr.name.match(/^\((\w+)\)$/);
            if (eventMatch) {
              const eventName = eventMatch[1];
              const methodName = attr.value.replace('()', '').trim();

              if (eventName && typeof (this as any)[methodName] === 'function') {
                el.addEventListener(eventName as string, (this as any)[methodName].bind(this));
              }

              el.removeAttribute(attr.name);
            }
          });
        });

        host.innerHTML = '';
        host.appendChild(container);
      }
    };
  };
}



@Component({
  selector: 'UserList',
  template: `
    <h2>Usuarios:</h2>
    <ul>
      <li *for="let user of users.list">
        {{ user.name }} - {{ user.age }}
      </li>
    </ul>
  `
})
class UserList {
  users = {
    list: [
      { name: 'Eduardo', age: 30 },
      { name: 'Ana', age: 25 }
    ]
  };
}

new UserList();

@Component({
  selector: 'Button',
  template: `
    <h2>Contador:</h2>
    <p>{{ counter }}</p>
    <button (click)="increment()">Incrementar</button>
  `
})
class Button {
  counter = 0;

  increment() {
    this.counter++;
    console.log('Contador:', this.counter);
    // Forzar re-render (opcionalmente puedes hacer un sistema reactivo real luego)
    document.getElementById('app')!.innerHTML = '';
    new Button(); // Esto vuelve a renderizar con el nuevo valor
  }
}

new Button();

@Component({
  selector: 'Info',
  template: `
    <h2>Ejemplo *if y click:</h2>
    <button (click)="toggle()">Toggle mensaje</button>

    <p *if="showMessage">
      Este mensaje aparece o desaparece con *if
    </p>
  `
})
class Info {
  showMessage = true;

  toggle() {
    this.showMessage = !this.showMessage;
    document.getElementById('app')!.innerHTML = '';
    new Info(); // Re-render manual
  }
}

new Info();


