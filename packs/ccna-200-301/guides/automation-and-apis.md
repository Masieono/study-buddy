# Automation, SDN, and APIs — CCNA Deep Dive

Automation is not a replacement for networking knowledge. It is a way to apply that knowledge
consistently at scale. The CCNA tests the concepts and vocabulary more than deep programming.

## Why automate

- **Consistency:** the same template produces the same configuration every time.
- **Speed:** deploy changes to many devices quickly.
- **Reduced human error:** fewer typos and forgotten steps.
- **Version control:** review, roll back, and audit changes.
- **Scalability:** manage growth without proportional manual effort.

The risk is also scale: a bad template can break many devices quickly. Use peer review,
testing, staged rollouts, and a rollback plan.

## Infrastructure as code

IaC stores the desired network state in files. Those files live in a repository, go through
review, and are applied by a tool. This is the same discipline as software development.

**Idempotency** means applying the same change repeatedly produces the same end state. Good
automation tools converge a device to the desired state rather than blindly appending commands.

## Traditional vs controller-based networking

| Traditional | Controller-based |
|---|---|
| Each device runs its own control plane | Control plane is centralized |
| Configured device by device | Policy and intent defined centrally |
| Slower, more error-prone at scale | Faster, more consistent |
| Data plane remains on devices | Data plane remains on devices |

The control plane decides where traffic should go. The data plane forwards it. SDN separates
these and lets a controller program the data plane through southbound APIs.

- **Northbound API:** applications and automation tools talk to the controller.
- **Southbound API:** the controller talks to network devices (NETCONF, RESTCONF, OpenFlow).

## Fabric, underlay, and overlay

- **Underlay:** the physical/IP network that provides reachability between fabric nodes.
- **Overlay:** logical networks built on top of the underlay, often with VXLAN.
- **Fabric:** the combined system of nodes and policies.

Cisco SD-Access uses:

- **Control plane node:** provides fabric control services.
- **Edge node:** connects endpoints.
- **Border node:** connects the fabric to external networks.

Cisco Catalyst Center (formerly DNA Center) provides templates, discovery, inventory,
Plug and Play, fabric management, and assurance.

## REST APIs

REST uses HTTP methods on resource URLs:

| CRUD | HTTP method | Meaning |
|---|---|---|
| Create | POST | Create a resource |
| Read | GET | Retrieve a resource |
| Update | PUT / PATCH | Replace or modify a resource |
| Delete | DELETE | Remove a resource |

Common status codes:

- 200 OK
- 201 Created
- 301 Moved Permanently
- 400 Bad Request
- 401 Unauthorized
- 403 Forbidden
- 404 Not Found
- 500 Internal Server Error

APIs are stateless: each request carries the information needed to process it, often an
authentication token. Responses are commonly JSON or XML.

## JSON

```json
{
  "hostname": "R1",
  "interfaces": [
    { "name": "Gi0/1", "enabled": true },
    { "name": "Gi0/2", "enabled": false }
  ],
  "mtu": 1500
}
```

- Objects use braces `{}` and key-value pairs.
- Arrays use brackets `[]`.
- Strings use double quotes.
- Numbers and booleans are unquoted.
- `null` is an empty value.
- JSON has no comments.

To read a value, follow the keys: `interfaces` is an array; `interfaces[0].name` is `Gi0/1`.

## Configuration management tools

| Tool | Model | Typical unit |
|---|---|---|
| Ansible | Agentless, SSH, push | YAML playbook |
| Terraform | Agentless, declarative IaC | HCL configuration |

Ansible is often chosen for network devices because it does not require an agent on the
device. Both tools aim for idempotent, repeatable outcomes; Ansible configures devices,
while Terraform provisions infrastructure declaratively.

## Automation security

- Authenticate and authorize every API call.
- Use HTTPS, not HTTP.
- Store credentials in a secrets manager, not in a repository.
- Limit the automation account's permissions.
- Log changes and keep an audit trail.
- Test in a lab or sandbox before production.

## AI and machine learning in network operations

- **Predictive AI** uses historical telemetry to forecast trends, capacity exhaustion, or
  failures. It is about estimating what is likely to happen next.
- **Generative AI** creates new content, such as text, summaries, images, or configuration
  drafts. It can accelerate documentation and template creation, but its output must be
  validated before it touches production.
- **Machine learning** learns patterns from data. In network operations it supports baselining,
  anomaly detection, event correlation, and capacity planning.
- **Human review and change control** remain mandatory. A model can produce a plausible but
  wrong command. Test in a lab or sandbox, stage the rollout, and keep a rollback path.
- **Data quality matters.** Models are only as good as the telemetry and labels they learn
  from. Missing, biased, or stale data produces unreliable recommendations.

## Lab exercises

- Query a public REST API with `curl` and inspect the JSON response.
- Write a small JSON object with nested arrays and extract a value.
- Build a YAML Ansible playbook that configures a hostname and an interface description.
- Compare a manual CLI change with the same change applied by a template.
- Explain how a controller's northbound API differs from its southbound API.
- Read a Catalyst Center or Meraki dashboard screenshot and identify inventory, templates,
  and assurance data.
