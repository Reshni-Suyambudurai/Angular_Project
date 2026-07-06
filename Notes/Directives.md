Your notes are **well structured**, but they are based on **Angular 15–17 syntax**. Since **Angular v20** (latest), the biggest change is that Angular recommends the new **built-in control flow**:

* ✅ `@if` instead of `*ngIf`
* ✅ `@for` instead of `*ngFor`
* ✅ `@switch` instead of `*ngSwitch`

`ngClass`, `ngStyle`, components, and custom directives are still used the same way.

Below are updated notes in the same style as yours, but using the latest Angular syntax.

---

# Angular Directives - Complete Notes (Angular v20)

## What is a Directive?

A **Directive** is a feature in Angular that **changes the appearance, behavior, or structure of an HTML element**.

It tells Angular **how an element should behave**.

---

# Types of Directives

Angular has **3 types of directives**.

```
                Directives
                     │
     ┌───────────────┼───────────────┐
     │               │               │
 Component      Structural      Attribute
 Directive       Directive       Directive
```

---

# 1. Component Directive

A **Component** is actually a **Directive with its own template**.

Every Angular application is built using components.

Example

```typescript
import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  template: `
    <h1>Home Page</h1>
    <p>Welcome to Angular 20!</p>
  `
})
export class HomeComponent {}
```

Use it

```html
<app-home></app-home>
```

Angular renders

```html
<h1>Home Page</h1>
<p>Welcome to Angular 20!</p>
```

### Why is it called a directive?

Because it tells Angular:

> "Whenever you find `<app-home>`, render this component."

---

# 2. Structural Directives

Structural directives **change the DOM structure**.

They can

* Create elements
* Remove elements
* Repeat elements
* Display different views

## Latest Angular (v20)

Angular now recommends using

```
@if
@for
@switch
```

instead of

```
*ngIf
*ngFor
*ngSwitch
```

for new applications.

---

# Example 1 — @if

Component

```typescript
isLoggedIn = true;
```

Template

```html
@if (isLoggedIn) {

    <p>Welcome User</p>

}
```

Output

```html
<p>Welcome User</p>
```

If

```typescript
isLoggedIn = false;
```

Output

Nothing.

Angular removes the `<p>` completely.

Think of it as

```
Condition?

YES
 ↓
Display HTML

NO
 ↓
Remove HTML
```

---

## Example 2 — @if with @else

Component

```typescript
isLoggedIn = false;
```

Template

```html
@if (isLoggedIn) {

    <h2>Dashboard</h2>

}
@else {

    <h2>Please Login</h2>

}
```

Output

```
Please Login
```

---

## Example 3 — @if with @else if

Component

```typescript
role = 'Manager';
```

Template

```html
@if (role === 'Admin') {

    <h2>Admin Dashboard</h2>

}
@else if (role === 'Manager') {

    <h2>Manager Dashboard</h2>

}
@else {

    <h2>User Dashboard</h2>

}
```

Output

```
Manager Dashboard
```

---

# Example 4 — @for

Component

```typescript
products = [
  'Laptop',
  'Phone',
  'Watch'
];
```

Template

```html
<ul>

@for (product of products; track product) {

    <li>{{ product }}</li>

}

</ul>
```

Angular creates

```html
<ul>

<li>Laptop</li>

<li>Phone</li>

<li>Watch</li>

</ul>
```

One `<li>` becomes many.

---

# Example 5 — @for with Index

```html
@for (product of products; track product; let i = $index) {

    <p>{{ i + 1 }}. {{ product }}</p>

}
```

Output

```
1. Laptop

2. Phone

3. Watch
```

Useful variables

```
$index
$count
$first
$last
$even
$odd
```

Example

```html
@for (product of products; track product; let first = $first) {

    <p>{{ product }} - First: {{ first }}</p>

}
```

---

# Example 6 — @empty

Suppose the array is empty.

```typescript
products = [];
```

Template

```html
<ul>

@for (product of products; track product) {

    <li>{{ product }}</li>

}
@empty {

    <li>No products found.</li>

}

</ul>
```

Output

```
No products found.
```

This replaces the need for combining `*ngIf` with `*ngFor`.

---

# Example 7 — @switch

Component

```typescript
status = 'success';
```

Template

```html
@switch (status) {

    @case ('success') {

        <h2>Payment Successful</h2>

    }

    @case ('failed') {

        <h2>Payment Failed</h2>

    }

    @default {

        <h2>Unknown Status</h2>

    }

}
```

Output

```
Payment Successful
```

---

# Example 8 – `@defer`, `@placeholder`, `@loading`, `@error`

These blocks are used to **delay loading a heavy component** until it is needed.

This improves the application's initial loading performance.

Imagine that **Sales Chart** is a heavy component.

---

## Template

```html
<h1>Dashboard</h1>

@defer {

    <app-sales-chart />

}
@placeholder {

    <p>📊 Chart will appear when needed...</p>

}
@loading {

    <p>Loading Sales Chart...</p>

}
@error {

    <p>Unable to load the Sales Chart.</p>

}
```



---

## What each block does

### `@defer`

Delays loading and rendering of a component until Angular decides it is needed.

```html
@defer {

    <app-sales-chart />

}
```

---

### `@placeholder`

Displays temporary content **before loading starts**.

```html
@placeholder {

    <p>Chart will appear when needed...</p>

}
```

---

### `@loading`

Displays content **while Angular is loading** the deferred component.

```html
@loading {

    <p>Loading Sales Chart...</p>

}
```

---

### `@error`

Displays fallback content **if loading fails**.

```html
@error {

    <p>Unable to load the Sales Chart.</p>

}
```


---

# 3. Attribute Directives

Attribute directives **do not create or remove elements**.

Instead, they

* Change styles
* Change CSS classes
* Change behavior

Examples

* `NgClass`
* `NgStyle`
* `routerLink`
* `routerLinkActive`
* Custom directives

---

# Example 1 — NgClass

Component

```typescript
isActive = true;
```

Template

```html
<button
  [ngClass]="{
    active: isActive,
    inactive: !isActive
  }">

    Submit

</button>
```

CSS

```css
.active{
    background:green;
    color:white;
}

.inactive{
    background:red;
    color:white;
}
```

Output

```html
<button class="active">
Submit
</button>
```

Only the class changes.

The button still exists.

---

# Example 2 — NgStyle

Component

```typescript
fontSize = 24;
```

Template

```html
<h2
[ngStyle]="{
  color:'blue',
  'font-size.px':fontSize
}">
Angular 20
</h2>
```

Output

Blue text with font size 24px.

---

# Example 3 — routerLink

```html
<a routerLink="/products">
Products
</a>
```

Clicking the link navigates **without refreshing the page**.

---

# Example 4 — routerLinkActive

```html
<a
routerLink="/products"
routerLinkActive="active">

Products

</a>
```

When the route is active

Angular automatically adds

```html
<a class="active">
Products
</a>
```

---

# Angular Forms - Complete Notes (ELI5)

---

# Angular has 3 ways to create forms

| Type                 | Managed By           | Read Value                       |
| -------------------- | -------------------- | -------------------------------- |
| Normal HTML Form     | Browser              | `document.querySelector().value` |
| Template-driven Form | Angular + HTML       | `this.username`                  |
| Reactive Form        | Angular + TypeScript | `this.username.value`            |

---

# 1. Normal HTML Form

## HTML

```html
<form>
    <input id="username">
</form>
```

User types

```
John
```

Browser stores it in the DOM.

To get it

```ts
const username =
(document.querySelector('#username') as HTMLInputElement).value;
```

### Flow

```
User

↓

Input Box

↓

DOM

↓

document.querySelector()

↓

TypeScript
```

**Problem**

* Angular doesn't know about the value.
* You manually access the DOM.

---

# 2. Template-driven Forms

## Idea

> **HTML creates the form. Angular builds the form objects automatically.**

You only bind inputs to variables.

---

## ngModel

Used to connect **one input** to **one variable**.

### Component

```ts
username = '';
```

### HTML

```html
<input
    [(ngModel)]="username"
    name="username">
```

User types

```
John
```

Angular automatically updates

```ts
this.username
```

Now

```ts
console.log(this.username);
```

Output

```
John
```

---

## Flow

```
User

↓

Input

↕

ngModel

↕

username variable
```

No DOM access needed.

---

## ngForm

Represents the **entire form**.

```html
<form #loginForm="ngForm">

</form>
```

Angular automatically creates

```
loginForm
```

Think

> Entire form object.

---

## ngModelGroup

Groups related controls.

Example

```html
<form>

    <div ngModelGroup="address">

        <input
            name="city"
            ngModel>

        <input
            name="state"
            ngModel>

    </div>

</form>
```

Angular creates

```
address

├── city
└── state
```

Think

> Folder of related inputs.

---

# Template-driven Summary

```
HTML

↓

Angular builds everything

↓

Component variable stores values
```

Read value

```ts
this.username
```

---

# 3. Reactive Forms

## Idea

> **You create the form in TypeScript. HTML only connects to it.**

Reactive Forms are built using:

* FormControl
* FormGroup
* FormArray (optional)
* formControlName
* formGroupName

---

# FormControl

Represents **one input field**.

Component

```ts
username = new FormControl('');
```

HTML

```html
<input [formControl]="username">
```

User types

```
John
```

Read value

```ts
this.username.value
```

---

Think

```
Input

↓

FormControl
```

One input = One FormControl.

---

# formControl

Used in HTML to connect directly to a FormControl object.

Component

```ts
username = new FormControl('');
```

HTML

```html
<input [formControl]="username">
```

Notice

```
[]
```

means

> Use the TypeScript variable.

Angular already has the FormControl.

No searching.

---

# FormGroup

Represents the **entire form**.

Component

```ts
profileForm = new FormGroup({

    username: new FormControl(''),

    password: new FormControl('')

});
```

Creates

```
profileForm

├── username
└── password
```

Think

> Folder.

---

# formGroup

Connects HTML to the FormGroup.

```html
<form [formGroup]="profileForm">

</form>
```

Without this,

Angular doesn't know which FormGroup to use.

Think

> "This form belongs to profileForm."

---

# formControlName

Connects one input to a FormControl **inside a FormGroup**.

Component

```ts
profileForm = new FormGroup({

    username: new FormControl('')

});
```

HTML

```html
<form [formGroup]="profileForm">

    <input formControlName="username">

</form>
```

Angular internally does

```ts
profileForm.get('username')
```

Think

> Find the control named `"username"`.

---

# formControl vs formControlName

## formControl

```ts
username = new FormControl('');
```

```html
<input [formControl]="username">
```

Angular already has the FormControl object.

No searching.

---

## formControlName

```ts
profileForm = new FormGroup({

    username: new FormControl('')

});
```

```html
<input formControlName="username">
```

Angular searches inside

```
profileForm
```

for

```
username
```

---

Easy memory

```
formControl

↓

Use THIS object
```

```
formControlName

↓

Find THIS name
```

---

# formGroupName

Used for nested groups.

Component

```ts
profileForm = new FormGroup({

    address: new FormGroup({

        city: new FormControl(''),

        state: new FormControl('')

    })

});
```

HTML

```html
<form [formGroup]="profileForm">

    <div formGroupName="address">

        <input formControlName="city">

        <input formControlName="state">

    </div>

</form>
```

Structure

```
profileForm

└── address

      ├── city
      └── state
```

Think

> Open the address folder first.

---

# FormArray

Used when the number of inputs is **dynamic**.

Example

```
Skills

Angular

React

Vue
```

Component

```ts
skills = new FormArray([

    new FormControl('Angular'),

    new FormControl('React')

]);
```

Think

```
skills

├── Angular
├── React
└── Vue
```

Use when users can add/remove items dynamically.


---

# Complete Comparison

| Feature               | Normal HTML                      | Template-driven                     | Reactive                                |
| --------------------- | -------------------------------- | ----------------------------------- | --------------------------------------- |
| Form created by       | Browser                          | Angular from HTML                   | Developer in TypeScript                 |
| Main building blocks  | HTML elements                    | `ngModel`, `ngForm`, `ngModelGroup` | `FormControl`, `FormGroup`, `FormArray` |
| Where value is stored | DOM                              | Component variable                  | `FormControl`                           |
| Read value            | `document.querySelector().value` | `this.username`                     | `this.username.value`                   |
| Validation            | Manual                           | Mostly in HTML                      | Mostly in TypeScript                    |
| Best for              | Very simple forms                | Small forms                         | Large and complex forms                 |

---
