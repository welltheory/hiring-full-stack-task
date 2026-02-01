# CRITICAL

We are just accepting a user id in the request headers and trusting that the
user is who thay claim to be.  We need to use JWTs to sign the user id and
other auth data to prevent impersonation.  This needs to be fixed immediatly.

# HIGH
 We are using the bang operator ("!") in a few places to force non-nullish-ness at
 runtime.  This silences the compiler warning, but just pushes the issue to
 runtime instead of catching it before we ship it.  We can use types to restrict
 what's allowed to be nully at compile time.

 We also need real unit tests for the entire backend, we currently just have
 unit tests for the utils.  We need unit tests for the controllers (with the
 services stubbed) and for the services (with the database stubbed).

# MEDIUM
There are a few comments here that all contribute to the same overall idea: the
router should just route requests to a controller, and a controller should just
call a method on a service.  By letting data logic leak into the controller and
having two "services" for the notification handling (queries is basically a
service, and is deprecated anyway), we are hurting maintainability and allowing
footguns to be left in the code.  Call it medium priority, it's not really a
problem until is suddenly is.

# NOTES

Overall, there a pattern of over-eager try/catching in this notifications code.
We can rely on express to do a good amount of out error handling for us, and
when we do need to catch an error, we should have a plan to recover based on the
error type.  If we don't expect an error or don't have a plan to recover, we
should just let the error get caught by the express middleware.
