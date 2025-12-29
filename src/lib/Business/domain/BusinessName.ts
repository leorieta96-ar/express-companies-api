export class BusinessName {
  value: string;

  constructor(value: string) {
    this.value = value;
    this.ensureIsValid();
  }

  private ensureIsValid() {
    if (this.value.length < 2) {
      throw new Error("BusinessName must be at least 2 characters long");
    }
    if (this.value.length > 100) {
      throw new Error("BusinessName must be less than 100 characters long");
    }
  }
}
