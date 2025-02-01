Below is a curated set of interview-style questions and answers covering **JavaScript**, **TypeScript**, **React Native**, **Performance Optimization**, and **System Design**. These will help you prepare for a Senior React Native Developer position that requires a deep understanding of front-end/mobile development, architectural design, and optimization strategies.

---

## 1. JavaScript

### Q1. What is the difference between **var**, **let**, and **const** in JavaScript?

**Answer:**

- **var**: Function-scoped or globally scoped, can be redeclared, and is hoisted with an initial value of `undefined`.
- **let**: Block-scoped, cannot be redeclared within the same scope, and is hoisted but not initialized until its declaration is evaluated (Temporal Dead Zone).
- **const**: Block-scoped, must be assigned at the time of declaration, and cannot be reassigned.

### Q2. Explain **hoisting** in JavaScript.

**Answer:**
Hoisting is the process by which JavaScript moves variable and function declarations to the top of their containing scope (global or function). Variables declared with `var` are hoisted but initialized with `undefined`, whereas `let` and `const` are also hoisted but remain uninitialized (in Temporal Dead Zone) until execution reaches their declaration.

### Q3. What are **closures** in JavaScript?

**Answer:**
A closure is formed when a nested function captures and remembers the variables of its outer function, even after the outer function has returned. Closures allow you to access an outer function’s scope from an inner function. They enable data privacy and can be used to create module patterns.

### Q4. How do **Promises** work, and how are they different from using **callbacks**?

**Answer:**

- **Promises** represent an asynchronous operation that can complete in one of three states: fulfilled, rejected, or pending. They return a single value (or error) and help avoid callback hell by chaining (`.then()`, `.catch()`).
- **Callbacks** require functions to be passed around and can lead to deeply nested structures if multiple asynchronous operations depend on each other.

### Q5. What is the difference between **synchronous** and **asynchronous** JavaScript?

**Answer:**

- **Synchronous** JavaScript executes code sequentially, blocking further execution until the current task is finished.
- **Asynchronous** JavaScript allows certain tasks to run in parallel (e.g., using callbacks, promises, async/await), preventing the UI or the main thread from blocking.

### Q6. Explain the concept of **event loop** in JavaScript.

**Answer:**
The event loop is the mechanism by which JavaScript handles asynchronous operations. It continuously checks the call stack and the callback queue, pushing functions from the callback queue to the call stack when the stack is empty. This allows non-blocking I/O operations and is key to JavaScript’s asynchronous behavior.

### Q7. What are **arrow functions** and how do they differ from normal functions?

**Answer:**
Arrow functions:

- Have a shorter syntax.
- Do not bind their own `this`; instead, they inherit `this` from the enclosing scope.
- Cannot be used as constructors (i.e., cannot use `new` with them).
- Do not have a `prototype` property.

### Q8. How does **debounce** differ from **throttle**?

**Answer:**

- **debounce**: Ensures a function is only called once the user has stopped triggering an event for a specified delay. Good for events like input changes or window resize.
- **throttle**: Executes a function at most once in a given interval, no matter how many times the event is triggered. Good for scroll or mousemove events where continuous calls are expensive.

---

## 2. TypeScript

### Q1. What are the benefits of using TypeScript over JavaScript?

**Answer:**

- **Static Typing**: Detect errors at compile time.
- **Enhanced IDE Support**: Better autocompletion, refactoring, and debugging.
- **Advanced Features**: Interfaces, generics, decorators, etc.
- **Readability and Maintainability**: Clearer code structure and self-documentation through type definitions.

### Q2. Explain **interfaces** vs **type aliases** in TypeScript.

**Answer:**

- **Interfaces**: Primarily used to describe the shape of an object or a contract. They can be extended or merged (declaration merging).
- **Type Aliases**: Can represent any type (primitive, union, tuple) and cannot be merged. Both can often be used interchangeably, but interfaces are generally preferred for object shapes.

### Q3. What are **generics** in TypeScript?

**Answer:**
Generics let you create reusable components by allowing types to be parameters. For example:

```ts
function identity<T>(arg: T): T {
  return arg;
}
```

Here, `T` is a placeholder that can be replaced by any concrete type when calling the function.

### Q4. How do you handle **module declarations** for libraries without type definitions?

**Answer:**
You can create a custom **ambient declaration file** (e.g., `global.d.ts` or `typings.d.ts`) and declare the module:

```ts
declare module "some-library" {
  // type definitions go here
}
```

This helps TypeScript understand the shape of the imported library’s exports.

### Q5. What is **enum** in TypeScript?

**Answer:**
`enum` is a TypeScript-specific feature that allows you to define named constants (both numeric and string-based). For example:

```ts
enum Direction {
  Up,
  Down,
  Left,
  Right,
}
```

Enums provide a friendly way to work with sets of related constants.

### Q6. Explain **Type Inference** in TypeScript.

**Answer:**
TypeScript can infer types where they are not explicitly stated. For example:

```ts
let message = "Hello";
// message is inferred as type string
```

This improves developer experience by reducing the need to annotate every single variable but maintaining type safety.

### Q7. What are **utility types** in TypeScript?

**Answer:**
Utility types are predefined generic types that help with common type transformations, such as `Partial<T>`, `Pick<T, K>`, `Omit<T, K>`, `Readonly<T>`, etc. For example, `Partial<T>` makes all properties of `T` optional.

---

## 3. React Native

### Q1. How does **React Native** differ from **React for the web**?

**Answer:**

- Instead of using DOM elements (`div`, `span`), React Native uses native components (`View`, `Text`, `Image`).
- Styles are created via JavaScript objects (similar to CSS but with slight differences).
- Navigation, gestures, and layout patterns are specific to mobile platforms (iOS/Android).
- Interactions with native modules or APIs require bridging code in Objective-C/Java/Kotlin.

### Q2. What are **core components** in React Native?

**Answer:**

- **View**: Container for other components (like a `div`).
- **Text**: Displays text strings.
- **Image**: Renders images.
- **ScrollView**, **TextInput**, **Touchable** elements, etc.
  These are building blocks used to create React Native UIs.

### Q3. How would you **optimize performance** in a React Native application?

**Answer:**

- Use **PureComponent** or `React.memo` for components that do not need to re-render frequently.
- Minimize unnecessary renders by correctly using `shouldComponentUpdate`.
- Use **FlatList** instead of `ListView` or naive list rendering for large data sets.
- Optimize images (resize/compress).
- Avoid excessive inline functions/objects in render.
- Consider using native modules for performance-critical operations.

### Q4. What is the difference between **controlled** and **uncontrolled** components in React Native?

**Answer:**

- **Controlled** components have their state managed by React. The value is passed as a prop, and changes trigger an `onChange` event to update the parent’s state.
- **Uncontrolled** components store their own state internally (similar to traditional HTML form elements). You typically query the DOM (or direct references in React Native) to get their current value.

### Q5. How do you handle **navigation** in React Native?

**Answer:**
Commonly using third-party libraries such as **React Navigation** or **React Native Navigation** (by Wix). They provide navigators like **StackNavigator**, **TabNavigator**, and **DrawerNavigator** for different UI patterns. You configure routes and transitions in JavaScript, while the library handles the native transitions under the hood.

### Q6. Explain the process of **bridging** in React Native.

**Answer:**
Bridging lets you write custom native modules to expose platform-specific functionality to React Native’s JavaScript code. For iOS, you write Objective-C/Swift bridging code; for Android, Java/Kotlin. The bridging layer uses a message queue (batched bridge) or the new JSI (JavaScript Interface) in newer architectures.

### Q7. How do you **debug** React Native apps?

**Answer:**

- Use the **React Native Debugger** or **Chrome DevTools** to inspect network calls and Redux state.
- Log statements with `console.log` in JavaScript.
- Use **Flipper** for advanced debugging (performance monitoring, logs, layout inspector).
- For iOS, use Xcode’s debugger; for Android, use Android Studio’s Logcat and debugging tools.

---

## 4. Performance Optimization

### Q1. How do you minimize **bundle size** in a React Native app?

**Answer:**

- Implement **code splitting** and lazy loading for modules not needed initially.
- Use **dynamic imports** for optional features.
- Remove unused libraries and code.
- Use minification/uglification for production builds.
- Compress images and other assets.

### Q2. What is **memoization** and how can it help with performance?

**Answer:**
Memoization is an optimization technique where function results are cached based on input parameters. If the same inputs are used again, the cached result is returned instead of recomputing. In React, hooks like `useMemo` or `useCallback` provide memoization for values or callback functions, preventing unnecessary re-renders.

### Q3. How would you approach optimizing a **large list** in React Native?

**Answer:**

- Use **FlatList** or **SectionList** with proper keys and `getItemLayout` if possible.
- Enable **windowing** or **pagination** (only rendering items in the viewport).
- Use pure components to avoid re-renders of list items.
- Optimize the data structure and only update data that has changed.

### Q4. Explain **virtualization** in the context of lists.

**Answer:**
Virtualization involves rendering only the visible portion of a huge data set to reduce memory and computational overhead. React Native’s `FlatList` handles virtualization by rendering only items that fit in the viewport plus a small offset.

### Q5. How do you handle **performance bottlenecks** caused by heavy computations in JavaScript?

**Answer:**

- Move heavy computations off the main thread (using Web Workers in the web or similar techniques in RN).
- Use memoization or caching.
- Offload to native modules if possible.
- Break down large tasks into smaller chunks to avoid blocking the JS thread.

### Q6. Can you describe how to use **Performance Profiling** tools in React Native?

**Answer:**

- **Flipper**: Provides profiling tools for CPU usage, memory, and network.
- **React Native Performance Monitor**: A built-in monitor (shake device -> Show Perf Monitor) for FPS.
- **Xcode Instruments** and **Android Studio Profiler**: Native-level profiling (CPU, memory, GPU).

---

## 5. System Design

### Q1. How would you design a **scalable mobile application** architecture using React Native?

**Answer (High-level overview):**

1. **UI Layer**: React Native components (Atomic design approach).
2. **State Management**: Redux, MobX, or Context API to manage global state.
3. **Business Logic**: Encapsulate logic in separate services or hooks.
4. **Networking Layer**: REST/GraphQL client library for data fetching and offline strategies.
5. **Caching**: Local database (e.g., Async Storage, SQLite) for offline support.
6. **Modularization**: Separate features into modules for easier maintenance and scaling.
7. **Monitoring/Logging**: Integrate logging (Sentry, Firebase Crashlytics).

### Q2. How do you handle **authentication** in a React Native application?

**Answer:**

- **Token-based auth** using OAuth or JSON Web Tokens (JWT).
- Store tokens securely (e.g., SecureStore on iOS, Keystore on Android).
- Use interceptors with your networking layer to attach tokens to every request.
- Refresh tokens before they expire, handle logout on token invalidation.

### Q3. Explain **Microservices** and how they might interact with a React Native front-end.

**Answer:**

- **Microservices** separate a larger application into smaller, independent services (Auth service, User service, Notification service).
- The React Native app communicates with these services through their APIs (often via a gateway or aggregator).
- Each service can be deployed and scaled independently, providing better flexibility and fault isolation.

### Q4. What is **GraphQL** and how does it differ from REST in system design?

**Answer:**

- **GraphQL** is a query language that allows clients to request exactly the data needed, reducing over-fetching or under-fetching.
- **REST** typically has multiple endpoints for different resources, can lead to multiple round-trips to fetch related data.
- GraphQL uses a single endpoint with typed schema, and clients define queries to retrieve exactly the shape of data they need.

### Q5. How would you set up a **CI/CD pipeline** for a React Native application?

**Answer:**

1. **Source Control**: Git (GitHub, GitLab, Bitbucket).
2. **CI Service**: Jenkins, CircleCI, GitLab CI, or Bitrise specialized for mobile.
3. **Build Scripts**: Automated builds for both iOS and Android, using Xcode build for iOS and Gradle for Android.
4. **Automated Tests**: Unit tests (Jest), integration/UI tests (Detox).
5. **Distribution**: Deploy to internal testing (TestFlight for iOS, internal tracks for Play Store) or directly to production.

### Q6. Describe a **logging and monitoring** strategy for React Native.

**Answer:**

- **Client-Side**: Use services like Sentry, Bugsnag, or Firebase Crashlytics for crash reporting and error logging.
- **Server-Side**: Collect logs in a centralized place (ELK stack, Datadog).
- **Real-time monitoring**: Tools like Flipper or custom dashboards to track performance metrics (CPU, memory usage, API latency).

### Q7. How do you handle **feature flags** or **A/B testing** in React Native?

**Answer:**

- Integrate with feature flag services (LaunchDarkly, Firebase Remote Config).
- Wrap features/components with checks based on the flags.
- Dynamically update flags from remote config to enable or disable features without redeploying the app.

---

## Final Tips for Interview Preparation

1. **Project Experience**: Be prepared to discuss specific challenges you faced and how you solved them—particularly regarding performance, navigation complexities, and building custom native modules.

2. **Communication**: Demonstrate how you collaborate with designers, product managers, and QA. Highlight your experience in mentoring junior developers.

3. **Continuous Learning**: Show familiarity with the latest React Native releases, library updates, and best practices.

4. **Depth + Breadth**: As a senior developer, interviewers expect both in-depth technical knowledge (e.g., bridging, performance optimization) and high-level architectural skills (system design patterns).

Use these questions and answers as a foundation. Expand on them with real-world examples from your past projects, and you’ll be in a strong position to **ACE** that interview.

---

**Good luck!**
