export class BusinessDescription {
  value?: string;

  constructor(value: string) {
    this.value = value;
    this.ensureIsValid();
  }

  private ensureIsValid() {
    if (this.value && this.value?.length > 500) {
      throw new Error(
        "BusinessDescription must be less than 500 characters long",
      );
    }
  }
}
