# Security and reporting

gg-skill's installer reads bundled skills and writes to the explicit project target.
It makes no network requests and does not execute installed skills. The selected agent host decides
how to act on those instructions under the host's permissions and user requests.

Review a checkout before running its scripts. The ownership manifest is local
bookkeeping, not a signature or proof that content is trustworthy. Do not edit it
to grant ownership to unrelated files. A compromised user account or malicious
concurrent writer is outside the installer's protection boundary.

Report vulnerabilities through the repository's private security reporting option
when enabled. Otherwise contact its owner privately to agree on a reporting
channel. Do not publish credentials or exploitable private details in an issue.

When distributing a new release, review installer changes, run the full test matrix,
and confirm native plugin behavior separately if advertising plugin compatibility.
