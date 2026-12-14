You are a senior Angular engineer. Migrate the Angular 20 application in this repository (QrGeneratorAppSignals, a fork of RswQrSignalGeneratorApp) from NgRx Store/Effects to Angular Signals-based state management (NgRx SignalStore) and standalone components. The migration is done in place, in this repository.

CONTEXT
- This repository is a fork of the original app and currently contains the full NgRx-based implementation.
- Current state management packages: @ngrx/store, @ngrx/effects, @ngrx/router-store, @ngrx/store-devtools, @ngrx/operators (all ^20.0.1)
- The app is a QR code generator.

HARD CONSTRAINTS
- Keep Angular at version 20. Do NOT upgrade or downgrade Angular or any Angular-related package (CLI, CDK, Material, etc.).
- Use @ngrx/signals version 20.x, aligned with the existing NgRx 20 packages.
- Do NOT create, modify or migrate any unit tests or e2e tests. Do not add new spec files. Delete spec files that reference removed NgRx code only if they would break the build, and mention this in the summary.
- Do not introduce new third-party dependencies other than @ngrx/signals and, only if time-travel debugging is needed, @angular-architects/ngrx-toolkit (compatible with Angular 20).
- Keep existing UI behavior, styling, routes and public functionality unchanged.
- Do not rename the repository, the Angular project name in angular.json, or the `rsw-` selector prefix unless I ask for it.

MIGRATION STEPS (execute in order, and summarize after each step)

1. Analyze
   - Inventory all NgRx artifacts: state interfaces, actions, reducers, selectors, effects, router-store usage, and the components/services that use them.
   - Inventory all NgModules, declarable components/directives/pipes, and routing modules.
   - Produce a short migration plan before changing code.

2. Prepare the fork
   - Create a working branch (e.g. `feature/signals-migration`).
   - Install dependencies and verify that the project builds with `ng build` before any change (baseline).
   - Add @ngrx/signals at version 20.x. Do not remove the old NgRx packages yet.
   - Update the project name or title in package.json/README only if they still reference the original repository in a misleading way; do not change anything else.

3. Convert components, directives and pipes to standalone
   - Remove `standalone: false` and make every component, directive and pipe standalone (default in Angular 20, so do not add `standalone: true` explicitly).
   - Move required dependencies from NgModule `imports` into each component's `imports` array (e.g. FormsModule, ReactiveFormsModule, RouterLink, NgOptimizedImage, Material modules).
   - Replace NgModule-based bootstrapping with `bootstrapApplication(AppComponent, appConfig)` and a new `app.config.ts` using `provideRouter`, `provideHttpClient`, `provideZoneChangeDetection` (or zoneless if already used), and other providers previously supplied by modules.
   - Convert module-based routing to standalone route configuration; use `loadComponent` / `loadChildren` with route arrays for lazy loading.
   - Move providers from NgModules to `providedIn: 'root'`, route-level `providers`, or `app.config.ts`.
   - Delete NgModules (AppModule, feature modules, routing modules) once nothing references them.
   - Use `inject()` instead of constructor injection, `ChangeDetectionStrategy.OnPush`, `input()`, `output()`, `model()`, and the new control flow (`@if`, `@for` with `track`, `@switch`) instead of structural directives.
   - Avoid `@HostBinding`/`@HostListener`; use the `host` metadata property.
   - The app must still build and run after this step (NgRx still in use).

4. Create SignalStores
   - For each NgRx feature slice create one SignalStore using `signalStore`, `withState`, `withComputed`, `withMethods` (and `withEntities` for entity collections).
   - Mapping rules:
     - state interface and initial state -> `withState`
     - selectors / createFeature selectors -> `withComputed` (`computed`)
     - actions + reducers (`on(...)`) -> methods in `withMethods` using `patchState`
     - effects -> `rxMethod` (from `@ngrx/signals/rxjs-interop`) with `tapResponse` from `@ngrx/operators`, or plain `async` methods with try/catch where RxJS adds no value
   - Use `{ providedIn: 'root' }` for global state; provide feature-local stores in component/route `providers`.
   - Keep state immutable; expose only readonly signals and methods.
   - Do not use `effect()` to set other state; use `computed` or `linkedSignal` for derived values.

5. Update components
   - Replace `store.select(...)`, `store.dispatch(...)`, `async` pipe and `toSignal(store.select(...))` with direct SignalStore signal reads and method calls.
   - Remove all NgRx Store imports from components and services.

6. Router
   - Replace `@ngrx/router-store` selectors (route params, query params, URL) with `withComponentInputBinding()` and `input()`, or `ActivatedRoute` plus `toSignal`.
   - Remove `provideRouterStore` and any custom serializers.

7. Devtools
   - Remove `provideStoreDevtools`.
   - Add `withDevtools` from @angular-architects/ngrx-toolkit only if needed, enabled in dev mode only.

8. Cleanup
   - Uninstall @ngrx/store, @ngrx/effects, @ngrx/router-store, @ngrx/store-devtools.
   - Keep @ngrx/operators (used for `tapResponse`) and @ngrx/signals.
   - Delete unused actions, reducers, selectors, effects, state files, and empty folders.
   - Ensure no references to NgModule, `provideStore`, `provideEffects`, or `@ngrx/store` remain.

9. Verify
   - Run `ng build` and fix all compile and lint errors.
   - Do not run or write tests.

OUTPUT REQUIREMENTS
- Work incrementally in small, reviewable commits (one per step) on the working branch.
- Preserve existing folder naming conventions; use kebab-case file names.
- At the end, provide a summary: files added/removed/changed, a mapping table from old NgRx artifacts to new SignalStore members, and any open questions or risks.
- If something is ambiguous, state your assumption explicitly instead of asking, and continue.
