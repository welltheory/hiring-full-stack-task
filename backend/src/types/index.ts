/**
 * Constructor type for class constructors
 */
export type Constructor<T> = new (...args: any[]) => T;

// NOTIFICATIONS_REVIEW: HIGH - We are using alot of "!`" operators in the codebase.
// This is not ideal and should be avoided.  Please use a custom Request type
// that knows that "user" is enforced by the middleware.
