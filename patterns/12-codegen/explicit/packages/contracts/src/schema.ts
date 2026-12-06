/**
 * A very small schema library. A schema validates a value at runtime and its static
 * type is derived from the same declaration, so there is nothing to keep in sync.
 */
export class ContractError extends Error {}

export interface Schema<T> {
  /** Returns the validated value or throws a ContractError naming the offending path. */
  parse(input: unknown, path?: string): T;
}

/** An object field that may be left out. */
export interface OptionalSchema<T> extends Schema<T | undefined> {
  readonly optional: true;
}

/** The TypeScript type a schema accepts. */
export type Infer<S> = S extends Schema<infer T> ? T : never;

export const string = (): Schema<string> => ({
  parse(input, path = 'value') {
    if (typeof input !== 'string') throw new ContractError(`${path} must be a string`);
    return input;
  },
});

export const number = (): Schema<number> => ({
  parse(input, path = 'value') {
    if (typeof input !== 'number' || Number.isNaN(input)) throw new ContractError(`${path} must be a number`);
    return input;
  },
});

export const boolean = (): Schema<boolean> => ({
  parse(input, path = 'value') {
    if (typeof input !== 'boolean') throw new ContractError(`${path} must be a boolean`);
    return input;
  },
});

export const array = <T>(item: Schema<T>): Schema<T[]> => ({
  parse(input, path = 'value') {
    if (!Array.isArray(input)) throw new ContractError(`${path} must be an array`);
    return input.map((element, index) => item.parse(element, `${path}[${index}]`));
  },
});

export const optional = <T>(inner: Schema<T>): OptionalSchema<T> => ({
  optional: true,
  parse: (input, path) => (input === undefined ? undefined : inner.parse(input, path)),
});

type Shape = Record<string, Schema<unknown>>;
type OptionalKeys<S extends Shape> = { [K in keyof S]: S[K] extends OptionalSchema<unknown> ? K : never }[keyof S];
type ObjectOf<S extends Shape> = { [K in Exclude<keyof S, OptionalKeys<S>>]: Infer<S[K]> } & {
  [K in OptionalKeys<S>]?: Exclude<Infer<S[K]>, undefined>;
};
type Simplify<T> = { [K in keyof T]: T[K] } & {};

/** An object with exactly the listed fields. Fields that are not listed are dropped. */
export function object<S extends Shape>(shape: S): Schema<Simplify<ObjectOf<S>>> {
  return {
    parse(input, path = 'value') {
      if (typeof input !== 'object' || input === null || Array.isArray(input)) {
        throw new ContractError(`${path} must be an object`);
      }
      const source = input as Record<string, unknown>;
      const result: Record<string, unknown> = {};
      for (const [key, field] of Object.entries(shape)) {
        const value = field.parse(source[key], `${path}.${key}`);
        if (value !== undefined) result[key] = value;
      }
      return result as Simplify<ObjectOf<S>>;
    },
  };
}
