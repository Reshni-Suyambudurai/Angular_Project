# Angular Quick Notes: Startup Flow + CLI Commands

---

# 1. Angular Application Startup Flow

## Files Involved

```text
src/
│
├── index.html
├── main.ts
│
└── app/
    ├── app.ts
    ├── app.html
    ├── app.css
    ├── app.config.ts
    └── app.routes.ts
```

---

## Startup Sequence

```text
Browser
   │
   ▼
index.html
   │
   ▼
main.ts
   │
   ▼
bootstrapApplication(App, appConfig)
   │
   ├── App Component
   └── app.config.ts
            │
            ▼
      app.routes.ts
            │
            ▼
      Router Setup
            │
            ▼
      Render UI
```

---

## Detailed Flow

### Step 1

Browser loads:

```html
index.html
```

Contains:

```html
<app-root></app-root>
```

This is a placeholder.

---

### Step 2

Angular bundle starts:

```typescript
main.ts
```

```typescript
bootstrapApplication(App, appConfig)
```

This starts Angular.

---

### Step 3

Angular loads:

```typescript
app.config.ts
```

Configures:

* Routing
* Error handlers
* HTTP providers
* Global services

---

### Step 4

Routing configuration:

```typescript
app.routes.ts
```

Example:

```typescript
export const routes = [
  {
    path: 'products',
    component: ProductListComponent
  }
];
```

---

### Step 5

Angular finds:

```html
<app-root>
```

inside:

```html
index.html
```

---

### Step 6

Angular creates:

```typescript
App Component
```

from:

```typescript
app.ts
```

and renders:

```html
app.html
```

---

### Step 7

Router loads components based on URL.

Example:

```text
/products
```

loads:

```typescript
ProductListComponent
```

---

# Who Calls Who?

```text
Browser
   │
   ▼
index.html
   │
   ▼
main.ts
   │
   ▼
bootstrapApplication()
   │
   ├── App Component
   │
   └── app.config.ts
           │
           ▼
      app.routes.ts
           │
           ▼
      Router
           │
           ▼
      Components
```

---

# 2. Create Angular Project

## Install Angular CLI

```bash
npm install -g @angular/cli
```

Verify:

```bash
ng version
```

---

## Create New Project

```bash
ng new angular-app-demo
```

Angular asks:

```text
Would you like routing? Yes
Stylesheet format? CSS
```

---

## Create Standalone Project

```bash
ng new angular-app-demo --standalone
```

---

## Navigate to Project

```bash
cd angular-app-demo
```

---

# 3. Run Angular Application

## Start Development Server

```bash
ng serve
```

Open:

```text
http://localhost:4200
```

---

## Auto Open Browser

```bash
ng serve -o
```

---

## Specific Port

```bash
ng serve --port 4300
```

---

# 4. Generate Components

## Create Component

```bash
ng g c products/product-list
```

Creates:

```text
products/
└── product-list/
    ├── product-list.ts
    ├── product-list.html
    ├── product-list.css
    └── product-list.spec.ts
```

---

## Short Form

```bash
ng g c products/product-list
```

---

## Skip Test File

```bash
ng g c products/product-list --skip-tests
```

---

# 5. Generate Service

## Create Service

```bash
ng g s services/product
```

Creates:

```text
services/
└── product.service.ts
```

---

## Skip Test

```bash
ng g s services/product --skip-tests
```

---

# 6. Generate Interface (Type)

## Create Interface

```bash
ng g interface types/product
```

Creates:

```text
types/
└── product.ts
```

Example:

```typescript
export interface Product {
  id: number;
  name: string;
  price: number;
}
```

---

# 7. Generate Model

```bash
ng g class models/product --type=model
```

Creates:

```text
models/
└── product.model.ts
```

---

# 8. Generate Route Guard

```bash
ng g guard guards/auth
```

Creates:

```text
guards/
└── auth.guard.ts
```

Used for:

```text
Authentication
Authorization
```

---

# 9. Generate Pipe

```bash
ng g pipe pipes/currency-format
```

Creates:

```text
pipes/
└── currency-format.pipe.ts
```

---

# 10. Generate Directive

```bash
ng g directive directives/highlight
```

Creates:

```text
directives/
└── highlight.directive.ts
```

---


# 11. Generate Environment Files

```bash
ng g environments
```

Creates:

```text
environments/
├── environment.ts
└── environment.development.ts
```

---

# 14. Generate Resolver

```bash
ng g resolver resolvers/product
```

Used to preload data before route loads.

---

# 15. Build Application

## Development Build

```bash
ng build
```

Output:

```text
dist/
```

---

## Production Build

```bash
ng build --configuration production
```

or

```bash
ng build --prod
```

(older versions)

---

# 16. Run Unit Tests

```bash
ng test
```

Runs:

```text
Karma + Jasmine
```

---

## Run Once

```bash
ng test --watch=false
```

---

### Typical Angular Folder Structure

```text
src/app/
│
├── components/
│   ├── product-list/
│   └── product-detail/
│
├── services/
│   └── product.service.ts
│
├── types/
│   └── product.ts
│
├── guards/
├── pipes/
├── directives/
│
├── app.ts
├── app.html
├── app.css
├── app.config.ts
└── app.routes.ts
```

This structure is common in modern standalone Angular applications and scales well for real-world projects.
