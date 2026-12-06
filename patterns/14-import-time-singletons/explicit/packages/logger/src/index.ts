export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

const SEVERITY: Record<LogLevel, number> = { debug: 10, info: 20, warn: 30, error: 40 };

export class Logger {
  constructor(
    private readonly scope: string,
    private readonly minLevel: LogLevel,
    private readonly output: string[],
  ) {}

  debug(message: string): void {
    this.write('debug', message);
  }

  info(message: string): void {
    this.write('info', message);
  }

  warn(message: string): void {
    this.write('warn', message);
  }

  error(message: string): void {
    this.write('error', message);
  }

  private write(level: LogLevel, message: string): void {
    if (SEVERITY[level] < SEVERITY[this.minLevel]) return;
    this.output.push(`${level.toUpperCase()} [${this.scope}] ${message}`);
  }
}

export interface Logging {
  getLogger(scope: string): Logger;
  /** Everything logged through this instance so far. */
  output(): readonly string[];
}

/**
 * Creates a logging setup. Each entry point creates exactly one and hands loggers to the
 * things it wires together; nothing is shared through module state.
 */
export function createLogging(options: { level: LogLevel }): Logging {
  const output: string[] = [];
  return {
    getLogger: (scope) => new Logger(scope, options.level, output),
    output: () => output,
  };
}
