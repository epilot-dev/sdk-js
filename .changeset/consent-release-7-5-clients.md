---
"@epilot/consent-client": minor
"@epilot/entity-client": minor
---

Versions of consent definitions (Consent Management release 7.5).

- Consent client: `publishConsentDefinition` takes an optional body with `name`, `description` and `from_version`. New operations `listConsentDefinitionVersions` and `getConsentDefinitionVersion`. Definitions gain `active_version`, `active_version_name`, `active_version_published_at` and `has_unpublished_changes`, and `listConsentDefinitions` takes `content=active` for the wording customers see.
- Consent client: the items of the consent definition resolver's answer gain `version` and `language`.
- Consent client: `ConsentChange` gains `definition_version`, `version_match` and `language`, the version of the definition a consent was given under and how it was found.
- Entity client: `ConsentValue.definition_version`. Only this field was taken over; other changes of the Entity API's spec are not part of this update.
