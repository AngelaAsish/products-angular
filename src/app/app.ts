import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  collegename="Amal Jyothi College Of Engineering"
  email="asdfg@gmail.com"
  person={
    name:'angela',
    email:"angela@gmail.com",
    contactme :"123456789"
  }
  protected readonly title = signal('project2');
}
