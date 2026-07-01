import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-item',
  templateUrl: './item.html',
  styleUrls: ['./item.css'],
  standalone: false // Явно указываем, что компонент не standalone
})
export class ItemComponent implements OnInit {
  items: string[] = ['Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5'];
  
  constructor() { }

  ngOnInit(): void {
    console.log('Item component loaded with Lazy Loading!');
  }
}