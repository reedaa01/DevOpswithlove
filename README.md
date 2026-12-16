![DevOps with Love — Infrastructure and automation](assets/parcours.svg)

# DevOps with Love

A collection of hands-on DevOps labs organized by technology. The first four labs use Bash to inspect a Linux host and turn service logs into short reports.

## Run a lab

From the repository root, try the HTTP error report with sample data. It reads from standard input, counts 5xx responses and ranks up to three services by error count.

```bash
printf 'api 503\nweb 200\napi 500\ncache 502\n' | bash 03-Bash/log-analysis/erreurs.sh
```

Expected output

```text
api 2
cache 1
```

## Bash scripts

Run these scripts with Bash on Linux. The host diagnostics use Linux process data and GNU utilities.

| Lab | What it does |
| --- | --- |
| System snapshot · [Original](03-Bash/system-monitoring/releve.sh) · [Reference](03-Bash/system-monitoring/reference/releve.sh) | Inspect host resources or capture a single semicolon-separated record with the reference script. |
| [Process analysis](03-Bash/process-analysis/processus.sh) | Rank the five processes with the largest resident memory usage. |
| [Disk alerts](03-Bash/disk-monitoring/volumes.sh) | Read volume names and usage percentages, then report volumes at or above 80%. |
| [HTTP error report](03-Bash/log-analysis/erreurs.sh) | Count server errors by service and break ties alphabetically. |

## Lab directory

Bash contains the current scripts. The other directories reserve space for upcoming labs.

| Domain | Focus |
| --- | --- |
| [Linux](01-Linux/) | Processes, storage and system services |
| [Networking](02-Networking/) | DNS, routing and HTTP diagnostics |
| [Bash](03-Bash/) | System snapshots, disk alerts and HTTP error reports |
| [Python](04-Python/) | Automation, data processing and APIs |
| [Git](05-Git/) | Branching, merge conflicts and recovery |
| [Docker](06-Docker/) | Images, networks and persistent storage |
| [Cloud](07-Cloud/) | Azure infrastructure and identity |
| [Terraform](08-Terraform/) | Modules, state and infrastructure changes |
| [Ansible](09-Ansible/) | Configuration management and repeatable deployments |
| [Kubernetes](10-Kubernetes/) | Workloads, scheduling and service discovery |
| [CI/CD](11-CI-CD/) | Builds, tests and release pipelines |
| [Monitoring](12-Monitoring/) | Metrics, dashboards and alerts |
| [Security](13-Security/) | Access control, secrets and hardening |
| [Troubleshooting](14-Troubleshooting/) | Incident investigation across services |
