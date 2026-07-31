import { CurrencyPipe, DatePipe, NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Myservice } from '../myservice';
import { BankDbService, BankRecord } from './bank-db.service';


@Component({
  selector: 'app-bank',
  standalone: true,
  imports: [NgIf, NgFor, FormsModule, CurrencyPipe, DatePipe],
  templateUrl: './bank.component.html',
  styleUrls: ['./bank.component.css'],
})
export class BankComponent {
  principal = 0;
  interestRate = 0;
  tenure = 0;
  interestAmount = 0;
  records: BankRecord[] = [];


  constructor(
    private ms: Myservice,
    private bankDb: BankDbService,
  ) {
    this.records = this.bankDb.getRecords();
  }


  calculateInterest(): void {
    this.interestAmount = this.ms.calculateInterest(this.principal, this.interestRate, this.tenure);
    const record: BankRecord = {
      principal: this.principal,
      interestRate: this.interestRate,
      tenure: this.tenure,
      interestAmount: this.interestAmount,
      createdAt: new Date().toISOString(),
    };
    this.bankDb.saveRecord(record);
    this.records = this.bankDb.getRecords();
  }

}
