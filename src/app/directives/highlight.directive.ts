import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';

/**
 * Structural Directive: HighlightDirective
 * 
 * Purpose: Conditionally renders elements based on severity level
 * 
 * This is a STRUCTURAL directive because it:
 * - Modifies the DOM structure by adding/removing elements
 * - Uses TemplateRef to reference the template
 * - Uses ViewContainerRef to manage the embedded view
 * - Syntax: *appHighlight (uses asterisk)
 * 
 * Key Concepts:
 * - TemplateRef<any>: Reference to the template that will be shown/hidden
 * - ViewContainerRef: Container where the DOM element will be rendered
 * - createEmbeddedView(): Adds the element to the DOM
 * - clear(): Removes the element from the DOM
 * - @Input setter: Reacts to input changes and updates the view
 * 
 * Usage:
 * <div *appHighlight="'high'">Shows only for high severity</div>
 * <div *appHighlight="severity">Dynamic severity from component</div>
 * 

 | Tool             | Purpose                     | ELI5                                           |
| ---------------- | --------------------------- | ---------------------------------------------- |
| Directive        | Makes a custom directive    | "I want to create my own Angular instruction." |
| Input            | Receives data from HTML     | "Let HTML tell me something."                  |
| TemplateRef      | Holds the original HTML     | "Remember what the element looks like."        |
| ViewContainerRef | Controls where HTML appears | "Show or hide the element."                    |

 */
@Directive({ //tells angular The next class is a directive
  selector: '[appHighlight]',
  standalone: true
})
export class HighlightDirective {
  private hasView = false;

  @Input()
// It's a setter.
// Whenever the input changes...
// Angular automatically runs it.
  set appHighlight(severity: 'high' | 'medium' | 'low') {
    // Only show element if severity is 'high'
    if (severity === 'high') {
      if (!this.hasView) {
        // Add element to DOM
        this.viewContainer.createEmbeddedView(this.templateRef);
        this.hasView = true;
      }
    } else {
      if (this.hasView) {
        // Remove element from DOM
        this.viewContainer.clear();
        this.hasView = false;
      }
    }
  }
//The constructor runs once when Angular creates the directive.
  constructor(
    //Angular gives the directive the original HTML template.
    private templateRef: TemplateRef<any>,
    //This is the place where Angular can insert or remove the HTML.
    private viewContainer: ViewContainerRef
  ) {}
}
