var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var Button_1, Info_1;
export function Component({ selector, template }) {
    return function (constructor) {
        return class extends constructor {
            constructor(...args) {
                super(...args);
                const host = document.getElementById(selector);
                if (!host)
                    return;
                const container = document.createElement('div');
                container.innerHTML = template.trim();
                // 1️⃣ - Procesar *for
                container.querySelectorAll('[*for]').forEach(node => {
                    const forAttr = node.getAttribute('*for');
                    if (!forAttr)
                        return;
                    const [_, itemName, arrayPath] = forAttr.match(/let\s+(\w+)\s+of\s+([\w\d\.\[\]]+)/) || [];
                    if (!itemName || !arrayPath)
                        return;
                    const array = arrayPath.split('.').reduce((acc, key) => acc?.[key], this);
                    if (!Array.isArray(array))
                        return;
                    const parent = node.parentElement;
                    array.forEach(item => {
                        const clone = node.cloneNode(true);
                        clone.removeAttribute('*for');
                        // Reemplazo de {{ item.prop }}
                        clone.innerHTML = clone.innerHTML.replace(/{{\s*([\w\.]+)\s*}}/g, (_, key) => {
                            const val = key.startsWith(itemName + '.')
                                ? key.replace(itemName + '.', '').split('.').reduce((a, k) => a?.[k], item)
                                : key.split('.').reduce((a, k) => a?.[k], this);
                            return val ?? '';
                        });
                        parent.insertBefore(clone, node);
                    });
                    node.remove();
                });
                // 2️⃣ - Procesar *if
                container.querySelectorAll('[*if]').forEach(node => {
                    const condition = node.getAttribute('*if');
                    if (!condition)
                        return;
                    const value = condition.split('.').reduce((acc, k) => acc?.[k], this);
                    if (!value) {
                        node.remove(); // Si es falsy, lo eliminamos
                    }
                    else {
                        node.removeAttribute('*if'); // Si es truthy, lo dejamos
                    }
                });
                // 3️⃣ - Reemplazo {{ variable }}
                container.innerHTML = container.innerHTML.replace(/{{\s*([\w\.]+)\s*}}/g, (_, key) => {
                    const val = key.split('.').reduce((acc, k) => acc?.[k], this);
                    return val ?? '';
                });
                // 4️⃣ - Eventos (click)="handler()"
                container.querySelectorAll('*').forEach(el => {
                    Array.from(el.attributes).forEach(attr => {
                        const eventMatch = attr.name.match(/^\((\w+)\)$/);
                        if (eventMatch) {
                            const eventName = eventMatch[1];
                            const methodName = attr.value.replace('()', '').trim();
                            if (eventName && typeof this[methodName] === 'function') {
                                el.addEventListener(eventName, this[methodName].bind(this));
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
let UserList = class UserList {
    users = {
        list: [
            { name: 'Eduardo', age: 30 },
            { name: 'Ana', age: 25 }
        ]
    };
};
UserList = __decorate([
    Component({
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
], UserList);
new UserList();
let Button = Button_1 = class Button {
    counter = 0;
    increment() {
        this.counter++;
        console.log('Contador:', this.counter);
        // Forzar re-render (opcionalmente puedes hacer un sistema reactivo real luego)
        document.getElementById('app').innerHTML = '';
        new Button_1(); // Esto vuelve a renderizar con el nuevo valor
    }
};
Button = Button_1 = __decorate([
    Component({
        selector: 'Button',
        template: `
    <h2>Contador:</h2>
    <p>{{ counter }}</p>
    <button (click)="increment()">Incrementar</button>
  `
    })
], Button);
new Button();
let Info = Info_1 = class Info {
    showMessage = true;
    toggle() {
        this.showMessage = !this.showMessage;
        document.getElementById('app').innerHTML = '';
        new Info_1(); // Re-render manual
    }
};
Info = Info_1 = __decorate([
    Component({
        selector: 'Info',
        template: `
    <h2>Ejemplo *if y click:</h2>
    <button (click)="toggle()">Toggle mensaje</button>

    <p *if="showMessage">
      Este mensaje aparece o desaparece con *if
    </p>
  `
    })
], Info);
new Info();
//# sourceMappingURL=componentDecorator.js.map