export interface JourneySessionToken {
  userId: string | null;
  generation: number;
}

export class JourneySessionGuard {
  private userId: string | null = null;
  private generation = 0;

  transition(userId: string | null): JourneySessionToken {
    if (this.userId !== userId) {
      this.userId = userId;
      this.generation += 1;
    }
    return this.capture();
  }

  capture(): JourneySessionToken {
    return { userId: this.userId, generation: this.generation };
  }

  isCurrent(token: JourneySessionToken): boolean {
    return token.userId === this.userId && token.generation === this.generation;
  }
}
