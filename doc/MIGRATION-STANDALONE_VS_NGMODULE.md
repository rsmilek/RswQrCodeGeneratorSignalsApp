# Angular: NgModule vs. Standalone

## Main differences

| | NgModule | Standalone |
| --- | --- | --- |
| Dependencies | in the module (`declarations`, `imports`) | directly in the component (`imports`) |
| Boilerplate | more (a module for each feature) | less |
| Learning curve | requires understanding modules | simpler |
| Lazy loading | via module (`loadChildren`) | `loadComponent` or `loadChildren` with routes |
| Tree-shaking | worse (the whole module is imported) | better (only what is needed) |
| Testing | `TestBed` with the module | component is imported directly |
| Bootstrap | `bootstrapModule` | `bootstrapApplication` + `provideRouter` etc. |

Standalone is the default since Angular 19, introduced in Angular 13.

## Advantages of standalone
- Less code, easier to understand.
- Component dependencies are visible in one place.
- Smaller bundles.
- The official direction of Angular.

## Disadvantages of standalone
- Imports are repeated in each component (e.g. `CommonModule`, Material modules); shared import arrays help.
- Migrating large legacy applications takes effort (schematic `ng generate @angular/core:standalone`).
- Older libraries still expect modules, although they can be imported into standalone components.
- Services are provided differently (`providers` in `app.config.ts` or in routes).

## New component definitions

### `imports: [NavigationComponent]`
- The template may use `NavigationComponent` (e.g. `<app-navigation>`).
- Replaces the declaration in a module.
- Without the import, Angular reports an unknown element error.
- Other components, directives, pipes or modules are imported the same way (`RouterLink`, `FormsModule`).

### `changeDetection: ChangeDetectionStrategy.OnPush`
- A change detection optimization, not directly related to standalone.
- The component is re-rendered only when:
  - an `@Input` reference changes,
  - an event occurs in the component or its child (e.g. a click),
  - a signal used in the template changes, or the `async` pipe emits,
  - `markForCheck()` is called manually.
- Advantage: better performance, supports immutability and signals.
- Disadvantage: mutating an object (`this.obj.x = 1`) does not update the UI; requires discipline (signals, observables with `async`, immutable data).

## Recommendation
Standalone components + `OnPush` + signals are today's recommended standard.
