# Scratch Pool Manager

This application will be designed to allow for a pool of scratch orgs to be deployed, checked out, used and released for CI / CD processes.  The idea behind it being that one of the biggest bottle necks in the CI process is creating scratch orgs and installing packages on it.  This project seeks to generate a pool of scratch orgs for a developer hub (DevHub) that can then be used to deploy code to and run tests on.  Then once CI processes are complete, released, destroyed and rebuilt to be reintroduced into the pool.

This project is still in very early development.  For the most recent updates, follow the [development branch](https://github.com/pcon/scratch-pool-manager/tree/devel).  For ongoing milestones and "stable" builds, follow the [releases](https://github.com/pcon/scratch-pool-manager/releases).

## Documentation

### Architecture

This application consists of a set of APIs used to request and release scratch orgs.  Additionally, it utilizes scheduled jobs on the back end to rebuild scratch orgs.

For more on the architecture including diagrams, refer to the [full documentation](docs/architecture).
