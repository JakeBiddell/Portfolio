declare global {
    interface String {
        ContainsUpper(): boolean;
        ContainsLower(): boolean;
        ContainsNumber(): boolean;
        ContainsSpecial(): boolean;
    }
}

const numbers = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
const specials = ['!', '”', '#', '$', '%', '&', '’', '(', ')', '*', '+', ',', '-', '.', '/',
    ':', ';', '<', '=', '>', '?', '@', '[', '\\', ']', '^', '_', '`', '{', '|', '}', '~', '}'];

String.prototype.ContainsUpper = function(this: string) {
    const stringArray: Array<string> = String(this).split('');
    return stringArray.some(v => v === v.toUpperCase());
};

String.prototype.ContainsLower = function(this: string) {
    const stringArray: Array<string> = String(this).split('');
    return stringArray.some(v => v === v.toLocaleLowerCase());
};

String.prototype.ContainsNumber = function(this: string) {
    const stringArray: Array<string> = String(this).split('');
    return stringArray.some(v => numbers.Contains(v));
};

String.prototype.ContainsSpecial = function(this: string) {
    const stringArray: Array<string> = String(this).split('');
    return stringArray.some(v => specials.Contains(v));
};

export { };
