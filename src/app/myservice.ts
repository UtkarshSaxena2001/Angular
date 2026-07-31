import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Myservice {
  constructor() { }

  calculateInterest(amount: number, intRate: number, tenure: number): number {
    return (amount * intRate * tenure) / 100;
  }

}
