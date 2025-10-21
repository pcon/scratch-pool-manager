# Architecture

## Flow State Diagrams

### Scratch Org Claim Request

CI tooling will request a Scratch Org and its credentials in order to start installing code and running tests.  To do so, the CI pipeline will request a scratch org via the Pool Manager's API.

```mermaid
sequenceDiagram
  participant CI
  participant PoolManager
  participant PoolDB@{ "type" : "database" }

  CI->>PoolManager: Request for Scratch Org
  PoolManager->>PoolDB: Query for unclaimed Scratch Org
  PoolDB->>PoolManager: Scratch Org record
  PoolManager->>PoolDB: Marks Scratch Org as Claimed
  PoolManager->>CI: Returns Scratch Org credentials
```

### Scratch Org Release Request

CI tooling will release a Scratch Org when it is done with it so it can be cleaned up and regenerated.  To do so, the CI pipeline will release a scratch org via the Pool Manager's API.

```mermaid
sequenceDiagram
  participant CI
  participant PoolManager
  participant PoolDB@{ "type" : "database" }

  CI->>PoolManager: Release for Scratch Org
  PoolManager->>PoolDB: Marks Scratch Org as Dirty
```

### Scratch Org Monitoring

In the background, the Pool Manager will run a scheduled job that checks for records that are in various states.  Depending on the state, it will start various sub flows to complete tasks.

```mermaid
sequenceDiagram
  participant Cron
  participant PoolDB@{ "type" : "database" }

  loop Every minute
    Cron->>PoolDB: Query for Dirty Scratch Orgs
    Note over Cron: Starts Deletion
    Cron->>PoolDB: Query for Creating Scratch Orgs
    Note over Cron: Checks creation status
    Cron->>PoolDB: Query for Installing Scratch Orgs
    Note over Cron: Checks installation status
  end
```

### Starting Scratch Org Deletion

Once a Scratch Org is marked as dirty it will be deleted from the Developer Hub and then the creation process started.

```mermaid
sequenceDiagram
  participant Cron
  participant PoolDB@{ "type" : "database" }
  participant OS

  Cron->>OS: Requests Scratch Org Deletion (Synchronous)
  Cron->>PoolDB: Marks Scratch Org as Deleted
  Cron->>OS: Requests Scratch Org Creation
  OS->>Cron: Returns Job Id
  Cron->>PoolDB: Marks Scratch Org as Creating and set Job Id
```

### Checking Scratch Org Creation

Once the Scratch Org is created, its credentials will be stored in the database and packages installed if necessary.

```mermaid
sequenceDiagram
  participant Cron
  participant PoolDB@{ "type" : "database" }
  participant OS

  Cron->>OS: Checks creating Scratch Orgs' Job Id status
  alt is complete
    OS->>Cron: Scratch Org credentials and information
    Cron->>PoolDB: Updates Scratch Org record
    Cron->>OS: Start package installation
    Cron->>PoolDB: Mark Scratch Org as Installing and set Job Id
  end
```

### Checking Scratch Org Installation

Once the packages have been installed on the Scratch Org then the org will be marked as ready for use by the CI pipelines.

```mermaid
sequenceDiagram
  participant Cron
  participant PoolDB@{ "type" : "database" }
  participant OS

  Cron->>OS: Checks installing Scratch Orgs' Job Id status
  alt is complete
    Cron->>PoolDB: Marks Scratch Org as Ready
  end
```
