import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer>
      © {{ year }}
    </footer>
  `,
  styleUrl: './footer.css',
  
})
export class FooterComponent {
  year = new Date().getFullYear();
}