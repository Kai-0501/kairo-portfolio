# Kairo Bridge

A sales report should not depend on a laptop window staying open. Kairo's Mac client hands off an approved workflow job to a Windows worker, checks status later, and retrieves the finished artifact.

## Job lifecycle

1. A client submits a typed workflow request with a stable retry key.
2. The worker accepts the job and records its identity. It owns execution after the client disconnects.
3. A returning client queries that same job, rather than starting over.
4. The client downloads the output and checks the reported size and SHA-256 digest.

The actual test used a single synthetic report and a restricted private connection. It verified same-job recovery and one execution on retry. It was not a claim about every workflow, host outage or production workload. The public repository does not contain the live service or host configuration.
