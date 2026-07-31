import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface CountryInfo {
  name: string;
  capital: string;
  language: string;
}

@Component({
  selector: 'app-country',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './country.component.html',
  styleUrls: ['./country.component.css'],
})
export class CountryComponent {
  countries: CountryInfo[] = [
    { name: 'India', capital: 'New Delhi', language: 'Hindi' },
    { name: 'Japan', capital: 'Tokyo', language: 'Japanese' },
    { name: 'Brazil', capital: 'Brasilia', language: 'Portuguese' },
  ];

  selectedCountryName = this.countries[0].name;

  get selectedCountry(): CountryInfo {
    return this.countries.find((country) => country.name === this.selectedCountryName) ?? this.countries[0];
  }
}
