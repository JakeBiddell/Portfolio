import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-mortgage-calculator',
  templateUrl: './mortgage-calculator.component.html',
  styleUrls: ['./mortgage-calculator.component.css']
})
export class MortgageCalculatorComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
    const loan = 990000;
    const interst = 0.024;
    const years = 25;

    const test = Math.ceil((loan * (interst / 12)) / (1 - (Math.pow((1 + (interst / 12)), (-1 * years * 12)))));
    console.log(test);
  }

}
