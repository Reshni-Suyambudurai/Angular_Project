import { Directive, ElementRef, Input, Renderer2, HostListener } from '@angular/core';

/**
 * Attribute Directive: TooltipDirective
 * 
 * Purpose: Displays a tooltip when hovering over an element
 * 
 * This is an ATTRIBUTE directive because it:
 * - Modifies the appearance/behavior of an existing DOM element
 * - Uses ElementRef to access the DOM element
 * - Uses Renderer2 to safely manipulate the DOM
 * - Syntax: [appTooltip] or appTooltip (no asterisk)
 * 
 * Key Concepts:
 * - ElementRef: Reference to the DOM element this directive is attached to
 * - Renderer2: Safe way to manipulate DOM (works with Angular Universal)
 * - @HostListener: Listens to events on the host element (mouseenter, mouseleave)
 * - nativeElement: Direct access to the underlying DOM element
 * - setStyle(): Dynamically set CSS styles on elements
 * - createElement(): Create new DOM elements programmatically
 * 
 * Usage:
 * <button appTooltip="Click me to continue">Hover me</button>
 * <span [appTooltip]="'Dynamic tooltip text'">Hover here</span>
 * <div [appTooltip]="tooltipMessage">Custom tooltip</div>
 */
@Directive({
  selector: '[appTooltip]',
  standalone: true
})
export class TooltipDirective {
  private tooltipElement: HTMLElement | null = null;

  @Input('appTooltip') tooltipText: string = '';

  constructor(
    private el: ElementRef,
    private renderer: Renderer2
  ) {}

  /**
   * Triggered when mouse enters the host element
   * Creates and displays the tooltip
   */
  @HostListener('mouseenter')
  onMouseEnter() {
    if (!this.tooltipText) return;

    // Create tooltip div element
    this.tooltipElement = this.renderer.createElement('div');
    const text = this.renderer.createText(this.tooltipText);
    
    // Add text content to tooltip
    this.renderer.appendChild(this.tooltipElement, text);
    
    // Style the tooltip (dark background with white text)
    this.renderer.setStyle(this.tooltipElement, 'position', 'fixed');
    this.renderer.setStyle(this.tooltipElement, 'background', '#333333');
    this.renderer.setStyle(this.tooltipElement, 'color', '#ffffff');
    this.renderer.setStyle(this.tooltipElement, 'padding', '8px 12px');
    this.renderer.setStyle(this.tooltipElement, 'border-radius', '4px');
    this.renderer.setStyle(this.tooltipElement, 'font-size', '12px');
    this.renderer.setStyle(this.tooltipElement, 'z-index', '9999');
    this.renderer.setStyle(this.tooltipElement, 'white-space', 'nowrap');
    this.renderer.setStyle(this.tooltipElement, 'box-shadow', '0 2px 8px rgba(0,0,0,0.15)');
    this.renderer.setStyle(this.tooltipElement, 'pointer-events', 'none');
    
    // Add tooltip to DOM body
    this.renderer.appendChild(document.body, this.tooltipElement);
    
    // Position tooltip relative to the element
    const rect = this.el.nativeElement.getBoundingClientRect();
    if (this.tooltipElement) {
      const tooltipWidth = this.tooltipElement.offsetWidth;
      const tooltipHeight = this.tooltipElement.offsetHeight;
      
      const top = rect.top - tooltipHeight - 8;
      const left = rect.left + (rect.width / 2) - (tooltipWidth / 2);
      
      this.renderer.setStyle(this.tooltipElement, 'top', `${top}px`);
      this.renderer.setStyle(this.tooltipElement, 'left', `${left}px`);
    }
  }

  /**
   * Triggered when mouse leaves the host element
   * Removes the tooltip from DOM
   */
  @HostListener('mouseleave')
  onMouseLeave() {
    if (this.tooltipElement) {
      this.renderer.removeChild(document.body, this.tooltipElement);
      this.tooltipElement = null;
    }
  }
}
