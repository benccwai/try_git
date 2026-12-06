import { currentContext } from '@studio/platform';

export interface ScopedRow {
  id: string;
  operatorId: string;
  voidedAt: string | null;
}

/**
 * Base class of every repository.
 *
 * All queries go through the default scopes, so that nobody can forget them:
 *  - tenancy: only rows of the operator of the current request
 *  - soft delete: voided rows are hidden
 */
export abstract class BaseRepository<T extends ScopedRow> {
  constructor(private readonly table: T[]) {}

  find(predicate: (row: T) => boolean = () => true): T[] {
    return this.scoped().filter(predicate);
  }

  findById(id: string): T | undefined {
    return this.scoped().find((row) => row.id === id);
  }

  /** Like `find`, but voided rows are included. The tenancy scope still applies. */
  findIncludingVoided(predicate: (row: T) => boolean = () => true): T[] {
    return this.ofCurrentOperator().filter(predicate);
  }

  update(id: string, changes: Partial<T>): boolean {
    const row = this.findById(id);
    if (!row) return false;
    Object.assign(row, changes);
    return true;
  }

  /** Bypasses the default scopes. For maintenance jobs and reports. */
  unscoped(): T[] {
    return [...this.table];
  }

  private ofCurrentOperator(): T[] {
    const { operatorId } = currentContext();
    return this.table.filter((row) => row.operatorId === operatorId);
  }

  private scoped(): T[] {
    return this.ofCurrentOperator().filter((row) => row.voidedAt === null);
  }
}
