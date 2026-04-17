import { Component, input } from '@angular/core';
import { Issue } from '../../models/issue.model';

@Component({
  selector: 'app-ticket-card',
  standalone: true,
  templateUrl: './ticket-card.component.html',
  styleUrls: ['./ticket-card.component.css']
})
export class TicketCardComponent {

  issue = input.required<Issue>();
  onResolve = input.required<(id: number) => void>();

  resolve() {
    this.onResolve()(this.issue().id);
  }
}
