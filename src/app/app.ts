import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Header } from './components/header/header';
import { FooterComponent } from './components/footer/footer';
import { TicketCardComponent } from './components/ticket-card/ticket-card';
import { Issue } from './models/issue.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, Header, FooterComponent, TicketCardComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  issues = signal<Issue[]>([
    { id: 1, title: 'Implement login page', priority: 'High', isResolved: false },
    { id: 2, title: 'Fix navigation bug', priority: 'Low', isResolved: false },
    { id: 3, title: 'Design new landing page', priority: 'Medium', isResolved: false },
    { id: 4, title: 'Write tests for the header', priority: 'Low', isResolved: true },
  ]);

  unresolvedCount = computed(() => this.issues().filter(i => !i.isResolved).length);

  resolveIssue(id: number) {
    this.issues.update(curr => 
      curr.map(issue => issue.id === id ? { ...issue, isResolved: true } : issue)
    );
  }
}
