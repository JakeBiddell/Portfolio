declare global {
  interface String {
    ContainsUpper(): boolean;
    ContainsLower(): boolean;
    ContainsNumber(): boolean;
    ContainsSpecial(): boolean;
  }
}

export {};
