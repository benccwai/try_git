export class Money {
  private constructor(private readonly minor: number) {}

  static cents(value: number): Money {
    return new Money(Math.round(value));
  }

  static dollars(value: number): Money {
    return new Money(Math.round(value * 100));
  }

  /** Accepts an existing Money or a plain amount. */
  static from(value: number | Money): Money {
    return value instanceof Money ? value : Money.dollars(value);
  }

  valueOf(): number {
    return this.minor;
  }

  toString(): string {
    const sign = this.minor < 0 ? '-' : '';
    return `${sign}$${(Math.abs(this.minor) / 100).toFixed(2)}`;
  }

  toJSON(): string {
    return this.toString();
  }
}
