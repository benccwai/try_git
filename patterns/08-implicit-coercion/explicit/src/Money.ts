/** An amount of money stored as an integer number of cents. Immutable. */
export class Money {
  private constructor(readonly cents: number) {
    if (!Number.isInteger(cents)) throw new Error(`Money must be whole cents, got ${cents}`);
  }

  static fromCents(cents: number): Money {
    return new Money(cents);
  }

  static fromDollars(dollars: number): Money {
    return new Money(Math.round(dollars * 100));
  }

  static readonly ZERO = new Money(0);

  add(other: Money): Money {
    return new Money(this.cents + other.cents);
  }

  subtract(other: Money): Money {
    return new Money(this.cents - other.cents);
  }

  /** Multiplies by a whole number; the result is always exact. */
  times(factor: number): Money {
    if (!Number.isInteger(factor)) throw new Error(`times() needs a whole number, got ${factor}`);
    return new Money(this.cents * factor);
  }

  isAtLeast(other: Money): boolean {
    return this.cents >= other.cents;
  }

  format(): string {
    const sign = this.cents < 0 ? '-' : '';
    return `${sign}$${(Math.abs(this.cents) / 100).toFixed(2)}`;
  }

  toString(): string {
    return this.format();
  }
}
