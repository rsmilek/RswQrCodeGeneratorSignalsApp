# Angular State Management: NgRx Store vs NgRx SignalStore

Purpose: document the learning curve and key differences between the classic Redux-based NgRx Store and NgRx SignalStore.

Note on terminology: SignalStore is not built into Angular itself. It is part of the NgRx family (`@ngrx/signals`) and is built on top of Angular's built-in Signals primitive (`signal`, `computed`, `effect`).

## 1. At a glance

| Aspect | NgRx Store (Redux-based) | NgRx SignalStore |
| --- | --- | --- |
| Package | `@ngrx/store`, `@ngrx/effects`, `@ngrx/entity` | `@ngrx/signals` |
| Paradigm | Redux: unidirectional flow, event-driven | Signal-based, method-driven, composable |
| Reactivity | RxJS Observables (`select`, `async` pipe, or `selectSignal`) | Angular Signals |
| State change | Dispatch action, reducer produces new state | Call a store method that uses `patchState` |
| Derived data | Selectors (`createSelector`) | `withComputed` |
| Side effects | Effects (`createEffect`) | `rxMethod` or plain async methods in `withMethods` |
| Collections | `@ngrx/entity` adapter | `withEntities` |
| Scope | Typically global (root) | Global or local (component-level) |
| Boilerplate | High | Low |
| Debugging | Redux DevTools, time travel, action log | Limited by default (DevTools via community or custom plugins) |
| RxJS knowledge | Required | Optional (needed only for `rxMethod`) |
| Typical use | Large apps, large teams, strict traceability | Small to large apps, feature-level state, faster delivery |

## 2. Core building blocks mapping

| Redux-based NgRx | SignalStore equivalent |
| --- | --- |
| `createAction` | Not needed, a store method is the "action" |
| `createReducer` + `on(...)` | `withState` + `patchState` inside `withMethods` |
| `createSelector` | `withComputed` |
| `createEffect` | `rxMethod` / async method in `withMethods` |
| `createFeature` | `signalStore(...)` |
| `StoreModule.forRoot` / `provideStore` | `{ providedIn: 'root' }` or `providers: [Store]` |
| `@ngrx/entity` adapter | `withEntities` + entity updaters (`addEntity`, `updateEntity`, ...) |
| Meta-reducers | `signalStoreFeature` / custom features |
| `ngOnInit` dispatch | `withHooks({ onInit })` |

## 3. Same feature, two implementations (simplified: toggle a todo)

### NgRx Store

```typescript
// actions
export const toggleTodo = createAction('[Todo] Toggle', props<{ id: number }>());

// reducer
export const reducer = createReducer(
  initialState,
  on(toggleTodo, (state, { id }) => ({
    ...state,
    todos: state.todos.map(t => t.id === id ? { ...t, done: !t.done } : t),
  }))
);

// selector
export const selectOpenCount = createSelector(
  selectTodos,
  todos => todos.filter(t => !t.done).length
);

// component
store.dispatch(toggleTodo({ id }));
openCount = this.store.selectSignal(selectOpenCount);
```

### SignalStore

```typescript
export const TodoStore = signalStore(
  { providedIn: 'root' },
  withState({ todos: [] as Todo[] }),
  withComputed(({ todos }) => ({
    openCount: computed(() => todos().filter(t => !t.done).length),
  })),
  withMethods((store) => ({
    toggle(id: number) {
      patchState(store, (s) => ({
        todos: s.todos.map(t => t.id === id ? { ...t, done: !t.done } : t),
      }));
    },
  }))
);

// component
store.toggle(id);
store.openCount();
```

## 4. Learning curve

| Topic | NgRx Store | SignalStore |
| --- | --- | --- |
| Concepts to learn first | Actions, reducers, selectors, effects, store setup, immutability | State, computed, methods, `patchState` |
| RxJS | Mandatory (effects, selectors, operators) | Only for `rxMethod` |
| Files per feature | 4-5 (actions, reducer, selectors, effects, module/provider) | 1 |
| Time to first working feature | Slow | Fast |
| Time to master | Long, but patterns are very explicit | Shorter, but design discipline is on the developer |
| Common pitfalls | Boilerplate fatigue, over-engineering, effect chains | Inconsistent structure across teams, logic spread into components, no enforced event log |
| Testing | Well-established (reducers and selectors are pure functions, effects with marbles) | Simple (test store methods and signals directly), fewer established conventions |

Rough effort scale (subjective):

- NgRx Store: steep initial curve, flat afterwards.
- SignalStore: gentle initial curve, requires conventions as the codebase grows.

## 5. Pros and cons

### NgRx Store
Pros:
- Strict, predictable data flow and a clear audit trail of every change.
- Excellent DevTools support (time travel, action replay).
- Strong conventions that scale across large teams.
- Mature ecosystem and many established patterns.

Cons:
- Significant boilerplate.
- Steeper learning curve, especially with RxJS.
- Can be overkill for local or simple state.

### SignalStore
Pros:
- Minimal boilerplate and a simple mental model.
- Native fit with Signals and zoneless Angular.
- Flexible scope (global, feature, component).
- Composable via `signalStoreFeature`.
- Good TypeScript inference.

Cons:
- No built-in action log or event-sourcing style traceability.
- Less rigid structure, so teams must define their own conventions.
- Younger API, so minor changes between versions are more likely.
- Fewer established patterns and learning resources.

## 6. When to choose what

| Situation | Recommendation |
| --- | --- |
| Large enterprise app, many teams, need for audit and DevTools | NgRx Store |
| Complex cross-feature workflows driven by events | NgRx Store |
| New project on modern Angular (signals, zoneless) | SignalStore |
| Feature-local or component-local state | SignalStore |
| Team new to NgRx or RxJS | SignalStore |
| Existing NgRx Store app | Keep it, adopt SignalStore for new local features |

Both can coexist in one application. NgRx Store also offers `selectSignal` to consume state as signals, which allows a gradual migration.

## 7. Suggested learning path

1. Understand Angular Signals (`signal`, `computed`, `effect`).
2. Learn SignalStore basics: `signalStore`, `withState`, `withComputed`, `withMethods`, `patchState`.
3. Add async handling with `rxMethod` and `withHooks`.
4. Add collections with `withEntities` and reuse logic with `signalStoreFeature`.
5. Learn the Redux concepts (actions, reducers, selectors, effects) to understand the classic NgRx Store and when its strictness pays off.

## 8. Summary

NgRx Store gives structure, traceability and tooling at the cost of boilerplate and a steeper learning curve. SignalStore gives simplicity and speed with Signals, and shifts responsibility for conventions to the team. For most new Angular projects SignalStore is a good default, while the classic NgRx Store remains a strong choice where strict, auditable state flow is required.

Note: this document was written from general knowledge without checking current documentation. Verify API details against the official NgRx docs (https://ngrx.io) for your Angular/NgRx version.
