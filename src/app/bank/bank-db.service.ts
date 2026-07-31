import { Injectable } from '@angular/core';

export interface BankRecord {
  principal: number;
  interestRate: number;
  tenure: number;
  interestAmount: number;
  createdAt: string;
}

@Injectable({
  providedIn: 'root',
})
export class BankDbService {
  private readonly storageKey = 'bank-interest-history';

  getRecords(): BankRecord[] {
    if (typeof localStorage === 'undefined') {
      return [];
    }

    const raw = localStorage.getItem(this.storageKey);
    if (!raw) {
      return [];
    }

    try {
      return JSON.parse(raw) as BankRecord[];
    } catch {
      return [];
    }
  }

  saveRecord(record: BankRecord): void {
    const records = this.getRecords();
    records.unshift(record);
    localStorage.setItem(this.storageKey, JSON.stringify(records.slice(0, 10)));
  }
}
