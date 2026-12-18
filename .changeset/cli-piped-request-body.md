---
"@epilot/cli": patch
---

Wait for the complete JSON request body when reading from a pipe. A pause longer than 100 ms could truncate the body or cause a JSON error. Operations without a request body leave stdin alone.
