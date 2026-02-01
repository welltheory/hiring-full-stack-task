Hi Marcus,

Way to go, we'll get that ready for them!  To address their needs:

- Full multi-tenant architecture with complete data isolation

We have docker-compose files for setting up the database and other services, we
can use that as a base for a k8s deploy that would also include the api and
frontend.  This would allow us to provision a new k8s cluster for each tenant,
completely partitionaing all user data.  ETA: 2 engineer-days

- Custom subdomain for each tenant (tenant1.ourapp.com, tenant2.ourapp.com)

We can use a reverse proxy like nginx to route requests to the correct
tenant's cluster based on the subdomain. ETA: 1 engineer-day

- SSO integration (SAML 2.0)

Our user schema is prepared to start adding SSO users, but out authentication
middleware is critically insecure (Details in NOTIFICATIONS_REVIEW.md).  We'll
need to prioritize fixing the auth middleware before we can safely add SSO
support.  ETA: 2-3 engineer-days

- Tenant-specific branding and configuration

Can we get any more details on what the want to see?  We could get a simple
your-logo-as-your-favicon set up once the tenant infrastructure is in place.
Depending on what else they want to see, we can get better estimates as we
gather requirements.  ETA: 1 engineer-day (blocked by multi-tenancy)

- Role-based access control per tenant

Since we're going to partition the tenenats at the network level (k8s), we can
implement Roles, we get the "per-tenant" requirement for free.  We'll start
with two roles: Admin and Member.  Let us know if they are expecting anything
more than that.  ETA: 1 engineer-day

- Audit logging for all tenant activities
Datadog is is collecting all requests already, we could have the api fetch
request logs and provide a report in the frontned (for admins only, of course).
ETA: 2 engineer-days

TOTAL ETA: ~9 engineer days.  We'll put two engineers on it and have it done
by EOD Thursday.  Let's meet up on Friday morning to go over what we have and
if we need any last-minute changes before the demo.  Very exciting!

Thanks,
Will
