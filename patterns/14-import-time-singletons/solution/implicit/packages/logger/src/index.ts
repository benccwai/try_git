export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

const SEVERITY: Record<LogLevel, number> = { debug: 10, info: 20, warn: 30, error: 40 };

/** Messages below this level are dropped. Set by whoever owns the configuration. */
let minLevel: LogLevel = 'info';

const output: string[] = [];

export function setLogLevel(level: LogLevel): void {
  minLevel = level;
}

export class Logger {
  constructor(private readonly scope: string) {}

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
    if (SEVERITY[level] < SEVERITY[minLevel]) return;
    output.push(`${level.toUpperCase()} [${this.scope}] ${message}`);
  }
}

export function getLogger(scope: string): Logger {
  return new Logger(scope);
}

/** Everything this process has logged so far. */
export function logOutput(): readonly string[] {
  return output;
}

export function clearLogOutput(): void {
  output.length = 0;
}
