Array.prototype.Contains = function<T>(this: Array<T> , item: T) {
    return this.some(value => value === item);
};

export { };
