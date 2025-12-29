export class BusinessCreatedAt {
  value: Date;

  constructor(value?: Date) {
    this.value = value || new Date();
  }
}
