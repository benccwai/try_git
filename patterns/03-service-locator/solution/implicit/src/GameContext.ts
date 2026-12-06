class ServiceRegistry {
  private readonly services = new Map<string, unknown>();

  register(name: string, service: unknown): void {
    this.services.set(name, service);
  }

  get<T>(name: string): T {
    if (!this.services.has(name)) {
      throw new Error(`Service not registered: ${name}`);
    }
    return this.services.get(name) as T;
  }

  tryGet<T>(name: string): T | undefined {
    return this.services.get(name) as T | undefined;
  }

  reset(): void {
    this.services.clear();
  }
}

export const GameContext = {
  services: new ServiceRegistry(),
};
