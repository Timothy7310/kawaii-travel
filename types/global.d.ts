declare global {
  type Nullable<T> = T | null;

  interface Dictionary<T> {
    [key: string]: T;
  }

  type TTimeoutId = ReturnType<typeof setTimeout>;
}
export {};
