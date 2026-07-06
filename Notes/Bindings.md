# Angular Data Binding (Angular v20) – Complete Notes

## What is Data Binding?

**Data Binding** is the process of connecting the **Component (TypeScript)** with the **Template (HTML)**.

It allows data to flow **from the component to the view, from the view to the component, or in both directions**.

```text
        Component (.ts)
              │
      Data Binding
              │
        Template (.html)
```

---

# Types of Data Binding

Angular provides **4 types of data binding**.

```text
              Data Binding
                    │
   ┌────────┬────────┬──────────┬──────────────┐
   │        │        │          │
Interpolation Property Event Two-way Binding
```

---

# 1. Interpolation Binding (`{{ }}`)

Interpolation displays **component data in the HTML template**.

**Syntax**

```html
{{ expression }}
```

Data flows:

```text
Component  ─────► HTML
```

---

## Example

### Component

```typescript
export class AppComponent {

  title = 'Angular 20';

}
```

### Template

```html
<h2>{{ title }}</h2>
```

### Output

```text
Angular 20
```

---

## Multiple Values

```typescript
firstName = 'John';
lastName = 'David';
```

```html
<h2>{{ firstName }} {{ lastName }}</h2>
```

Output

```text
John David
```

---

## Expressions

```typescript
price = 500;
quantity = 3;
```

```html
<p>Total = {{ price * quantity }}</p>
```

Output

```text
Total = 1500
```

---

## Methods

```typescript
getName() {
    return "Resh";
}
```

```html
<h2>{{ getName() }}</h2>
```

Output

```text
Resh
```

---

# 2. Property Binding (`[ ]`)

Property binding sends data from the **component** to an **HTML element property**.

**Syntax**

```html
[property]="expression"
```

Data flows:

```text
Component ─────► HTML Property
```

---

## Example 1 – Image

### Component

```typescript
imageUrl = 'assets/angular.png';
```

### Template

```html
<img [src]="imageUrl">
```

Angular sets

```html
<img src="assets/angular.png">
```

---

## Example 2 – Disable Button

### Component

```typescript
isDisabled = true;
```

### Template

```html
<button [disabled]="isDisabled">
Submit
</button>
```

Output

```text
Disabled Button
```

---

## Example 3 – Dynamic Placeholder

```typescript
placeholderText = 'Enter Name';
```

```html
<input [placeholder]="placeholderText">
```

---

# 3. Event Binding (`( )`)

Event binding sends data from the **HTML template** to the **component**.

It is used to respond to user actions.

**Syntax**

```html
(event)="method()"
```

Data flows:

```text
HTML ─────► Component
```

---

## Example 1 – Button Click

### Component

```typescript
message = '';

showMessage() {
    this.message = 'Button Clicked';
}
```

### Template

```html
<button (click)="showMessage()">
Click Me
</button>

<p>{{ message }}</p>
```

Output after clicking

```text
Button Clicked
```

---

## Example 2 – Keyup Event

### Component

```typescript
name = '';
```

### Template

```html
<input
(keyup)="name = $any($event.target).value">

<p>{{ name }}</p>
```

Typing

```text
John
```

Output

```text
John
```

---

## Common Events

```text
(click)

(dblclick)

(keyup)

(keydown)

(mouseenter)

(mouseleave)

(change)

(input)

(submit)

(focus)

(blur)
```

---

# 4. Two-way Binding (`[( )]`)

Two-way binding combines

* Property Binding
* Event Binding

Changes in the component update the view, and changes in the view update the component.

**Syntax**

```html
[(ngModel)]
```

Data flows:

```text
Component ◄────► HTML
```

---

## Import

```typescript
import { FormsModule } from '@angular/forms';
```

---

## Example

### Component

```typescript
name = '';
```

### Template

```html
<input [(ngModel)]="name">

<p>{{ name }}</p>
```

---

### Output

If user types

```text
Angular
```

The input box updates the variable, and the variable updates the paragraph.

```text
Angular
```

---

## Flow

```text
User Types
      │
      ▼
Input Box
      │
      ▼
Component Variable
      │
      ▼
Paragraph Updates
```

---

# One-way vs Two-way Binding

| One-way Binding                     | Two-way Binding               |
| ----------------------------------- | ----------------------------- |
| Data moves in one direction         | Data moves in both directions |
| Faster                              | Slightly more processing      |
| Uses Interpolation, Property, Event | Uses `[(ngModel)]`            |

---

# Summary Table

| Binding              | Syntax                | Direction                 | Example              |
| -------------------- | --------------------- | ------------------------- | -------------------- |
| **Interpolation**    | `{{ value }}`         | Component → HTML          | `{{ name }}`         |
| **Property Binding** | `[property]="value"`  | Component → HTML Property | `[src]="image"`      |
| **Event Binding**    | `(event)="method()"`  | HTML → Component          | `(click)="save()"`   |
| **Two-way Binding**  | `[(ngModel)]="value"` | Component ↔ HTML          | `[(ngModel)]="name"` |



---

# Real-Life Examples

| Requirement                          | Binding Used     |
| ------------------------------------ | ---------------- |
| Show logged-in username              | Interpolation    |
| Display a profile picture            | Property Binding |
| Handle button click                  | Event Binding    |
| Search box that updates while typing | Two-way Binding  |

## Easy Trick to Remember

* **`{{ }}`** → Display data.
* **`[ ]`** → Set an HTML property.
* **`( )`** → Listen to an event.
* **`[( )]`** → Keep component and UI synchronized automatically.
