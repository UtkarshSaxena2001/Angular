import { CurrencyPipe, DatePipe, NgIf, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Component, signal } from '@angular/core';
import { Employee } from './Employee';

import { Comp1Component } from './comp1/comp1.component';
import { Comp2Component } from './comp2/comp2.component';
import { CountryComponent } from './country/country.component';
import { BankComponent } from './bank/bank.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: true,
  imports: [NgIf, FormsModule, UpperCasePipe, CurrencyPipe, DatePipe, Comp1Component, Comp2Component, CountryComponent, BankComponent],
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('App');

  emp: Employee = new Employee();
  today = new Date();
  showCountry = false;

  constructor() {
    this.emp.name = 'Yash';
    this.emp.salary = 100000;
  }
}
