export class ProductCreatedAt {
  value: Date;

  constructor(value?: Date) {
    this.value = value || new Date();
  }
}
