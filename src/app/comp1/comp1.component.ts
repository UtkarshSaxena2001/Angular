import { NgClass, NgFor, NgIf, NgSwitch, NgSwitchCase } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { emps } from '../Employees'

@Component({
  selector: 'app-comp1',
  standalone: true,
  imports: [NgIf, NgFor, NgSwitch, NgSwitchCase, NgClass, FormsModule],
  templateUrl: './comp1.component.html',
  styleUrls: ['./comp1.component.css'],
})
export class Comp1Component {
  myName = 'Utkarsh Saxena';
  hoverMessage = '';
  emps1 = emps;

  people: any[] = [
      {name: 'Leena', age: 26, country:'India'},
      {name: 'Utkarsh', age:25, country:'USA'},
      {name: 'Mansi', age:22, country: 'UK'},
      {name: 'Meghana', age:24, country:'USA'},
      {name: 'Mannat', age:25, country:'USA'}
  ]

  welcome(): void {
    this.hoverMessage = 'Welcome to mouseover';
  }
}
