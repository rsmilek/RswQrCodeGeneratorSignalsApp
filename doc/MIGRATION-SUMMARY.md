# NgRx Store to SignalStore Migration Summary

Branch: `feature/signals-migration` (Angular 20, `@ngrx/signals` ^20.1.0). `ng build` passes. Tests were neither run nor modified.

## Commits

| Commit | Description |
|---|---|
| `64e9a43` | Add `@ngrx/signals` 20.x |
| `654eff3` | Standalone components, `app.config.ts`, standalone routes |
| `ae29c5c` | Add `AppStore` SignalStore |
| `d4c8975` | Replace NgRx store/effects/router-store/devtools usage with `AppStore` (steps 5-7 combined, because the build breaks if split) |
| `dd4bd92` | Remove `@ngrx/store`, `effects`, `router-store`, `store-devtools` |

## Steps

1. **Analyze:** one NgRx slice (`app`, 7 state fields, 11 actions, 8 effects, 7 selectors), router-store used once, devtools used. Three NgModules (`AppModule`, `AppRoutingModule`, `MaterialModule`), nine declared components, no directives or pipes.
2. **Prepare:** created the branch, took the baseline build, and added `@ngrx/signals`.
3. **Standalone:**
   - All components are standalone, with `imports`, `inject()` and `OnPush`.
   - `input()`, `output()`, `viewChild()`, `toSignal` and `@for` replace the old decorators and `async` pipe.
   - `bootstrapApplication` plus `app.config.ts` replaces the module bootstrap.
   - `app.routes.ts` uses `loadComponent`.
   - All NgModules are deleted.
   - The `standalone: false` schematic defaults are removed from `angular.json`.
4. **SignalStores:** `AppStore` in `src/app/state/app.store.ts` (`providedIn: 'root'`).
5. **Components:** direct store signal reads and method calls. No NgRx Store imports remain.
6. **Router:** `withComponentInputBinding()` plus route-data inputs (`tag`, `qrCodeFormComponent`).
7. **Devtools:** removed. `withDevtools` was not needed.
8. **Cleanup:** uninstalled the four NgRx packages. Kept `@ngrx/operators` and `@ngrx/signals`. Deleted the old actions, reducer, selectors and effects.
9. **Verify:** `ng build` passes.

## Files

- **Added:** `src/app/app.config.ts`, `src/app/app.routes.ts`, `src/app/state/app.store.ts`.
- **Removed:**
  - `src/app/app.module.ts`
  - `src/app/app-routing.module.ts`
  - `src/app/shared/material/material.module.ts`
  - `src/app/state/app.actions.ts`
  - `src/app/state/app.effects.ts`
  - `src/app/state/app.reducer.ts`
  - `src/app/state/app.selectors.ts`
- **Changed:**
  - `src/main.ts`
  - All components under `src/app/components`
  - Services: `dark-mode`, `image`, `qr-code-generator-api`, `notification` (now `inject()`)
  - `angular.json`
  - `package.json` and `package-lock.json`
- **Kept:** `src/app/state/app.state.ts` (the `AppState` interface used by `withState`).

## Old NgRx to new SignalStore mapping

| Old NgRx | New |
|---|---|
| `AppState`, `initialState`, `appInit` | `withState<AppState>(() => …)`; initial `isDarkMode` comes from `DarkModeService` |
| Field selectors (7) | State signals from `withState` (`store.isDarkMode()` and so on) |
| `generatingQrCodeError !== ''` check in the component effect | `withComputed`: `hasGeneratingQrCodeError` |
| `toggleDarkMode` and `setDarkMode` (action, reducer and effect) | `toggleDarkMode()` and `setDarkMode()` call `patchState` and update `DarkModeService` |
| `qRCodeRouterNavigated` (action, reducer and router effect) | `resetQrCode()`, called in the `QrCodeMainComponent` constructor |
| `generateUrl/Email/CZPaymentQRCodeBlob`, success, fail, `qRCodeBlobToData` | `rxMethod`s `generateUrlQrCode`, `generateEmailQrCode`, `generateCzPaymentQrCode`, each using `concatMap` and `tapResponse`, with the blob-to-data step chained |
| `downloadQRCodeBlobBegin` and `End` | `rxMethod` `downloadQrCodeBlob` |
| `provideStore`, `provideEffects`, `provideRouterStore`, `provideStoreDevtools` | removed |
| `ROUTER_NAVIGATION` and `isRouteQrCodeUrl` | removed; component recreation and route-data inputs replace them |

## Assumptions and risks

- **Spec files:** they are outside the `ng build` tsconfig, so none were deleted or edited. They still use the old NgModule-style setup and will likely fail under `ng test`.
- **State reset:** it now happens when `QrCodeMainComponent` is created, not on `ROUTER_NAVIGATION`. This matches the old behaviour because each QR route has its own route config, so the component is recreated on navigation. It needs checking in the browser.
- **Blob conversion errors:** a failed Blob-to-data conversion now sets the error state, which shows the "API call failed!" snackbar. Before, it was unhandled.
- **Animations:** only `provideAnimationsAsync` is kept (the old module also had `BrowserAnimationsModule`). The duplicate `provideHttpClient` call is merged into one.
- **Zone change detection:** `provideZoneChangeDetection({ eventCoalescing: true })` is explicit.
- **Unused dependency:** `@angular/platform-browser-dynamic` is no longer used. I left it because Angular packages were out of scope.
- **Selector prefix:** it is `app`, not `rsw-`, and I left it as is.
