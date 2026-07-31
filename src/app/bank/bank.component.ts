import { CurrencyPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Myservice } from '../myservice';


@Component({
  selector: 'app-bank',
  standalone: true,
  imports: [FormsModule, CurrencyPipe],
  templateUrl: './bank.component.html',
  styleUrls: ['./bank.component.css'],
})
export class BankComponent {
  principal = 0;
  interestRate = 0;
  tenure = 0;
  interestAmount = 0;


  constructor(private ms: Myservice) {
  }


  calculateInterest(): void {
    this.interestAmount = this.ms.calculateInterest(this.principal, this.interestRate, this.tenure);
  }

}

