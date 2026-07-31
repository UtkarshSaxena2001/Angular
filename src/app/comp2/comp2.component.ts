import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-comp2',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './comp2.component.html',
  styleUrls: ['./comp2.component.css'],
})
export class Comp2Component {
  no1 = 0;
  no2 = 0;
  result = 0;

  add(): void {
    this.result = Number(this.no1) + Number(this.no2);
  }
}
