import { Component, OnInit } from '@angular/core';
import { Property } from '../common';

@Component({
  selector: 'app-add-property',
  templateUrl: './add-property.component.html',
  styleUrls: ['./add-property.component.css']
})
export class AddPropertyComponent implements OnInit {
  property: Property = {
    id: '',
    Owner: null,
    Title: '',
    Description: '',
    Address: {
      Number: '',
      Street: '',
      Town: '',
      City: '',
      County: '',
      Postcode: '',
    }
  };
  constructor() { }

  ngOnInit(): void {
  }

}
