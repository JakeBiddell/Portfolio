declare global {
  interface Array<T> {
    Contains(item: T): boolean;
  }
}

export {};
