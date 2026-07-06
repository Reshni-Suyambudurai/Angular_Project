import { Component } from '@angular/core';
import { CommonModule, UpperCasePipe } from '@angular/common';
import { HighlightDirective } from '../../directives/highlight.directive';
import { TooltipDirective } from '../../directives/tooltip.directive';

@Component({
  selector: 'app-home',
  imports: [HighlightDirective, TooltipDirective, CommonModule, UpperCasePipe],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  criticalAlertLevel: 'high' | 'medium' | 'low' = 'medium';

  toggleCriticalLevel() {
    this.criticalAlertLevel = this.criticalAlertLevel === 'high' ? 'medium' : 'high';
  }
}
