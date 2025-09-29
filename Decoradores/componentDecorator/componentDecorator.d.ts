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
export declare function Component({ selector, template }: ComponentOptions): <T extends {
    new (...args: any[]): {};
}>(constructor: T) => {
    new (...args: any[]): {};
} & T;
export {};
//# sourceMappingURL=componentDecorator.d.ts.map