# Metadaten-Übersicht - MII IG Meta v2027.0.0-rc.1

* [**Inhaltsverzeichnis**](toc.md)
* **Metadaten-Übersicht**

## Metadaten-Übersicht

Diese Seite enthält Übersetzungen aus der Originalsprache, in der der Leitfaden verfasst wurde. Informationen zu diesen Übersetzungen und Anweisungen zum Abgeben von Feedback zu den Übersetzungen finden Sie [hier](translationinfo.md).

Diese Seite beschreibt die maschinenlesbaren Metadaten des Meta-Moduls. Die Metadaten unterstützen Auffindbarkeit, Validierung, Governance, Versionierung und Nachnutzung der FHIR-Artefakte des Leitfadens.

### CRMI-Konformität

Der erzeugte ImplementationGuide beansprucht die CRMI-Profile für verteilbare, veröffentlichbare und maschinenlesbare ImplementationGuides aus [CRMI 3.0.0-ballot](https://hl7.org/fhir/uv/crmi/3.0.0-202701-ballot/). Er deklariert folgende Metadaten:

| | |
| :--- | :--- |
| Freigabedatum | `2026-09-10` |
| Geltungszeitraum | beginnt`2027` |
| Wissensfähigkeit | `shareable`,`publishable` |
| Paketquelle | `de.medizininformatikinitiative.kerndatensatz.meta`in`2027.0.0-rc.1` |
| Versionsalgorithmus | `semver`, angewendet auf die SemVer-kompatible CalVer-Darstellung |
| Zweck und Verwendung | maschinenlesbare Publikation, Auffindbarkeit, Validierung, Versionierung und konsistente Anwendung des Meta-Moduls |
| Thema | NCI Thesaurus`C80260` |
| Beitragende | Autor, Redaktion, Reviewer und befürwortende Gremien als Kontaktdaten |

Die IG-seitige `artifact-versionPolicy` und die modulspezifische maschinenlesbare Lizenz-Extension sind nicht deklariert. Die Lizenz des Leitfadens bleibt `CC-BY-4.0`; die kanonischen Artefakte des Moduls behalten ihre bisherigen maschinenlesbaren Lizenzmetadaten.

### Abdeckung auf Ressourcenebene

Das Meta-Modul wendet das CRMI-Publikationsmuster des Basismoduls auf die Ressourcentypen an, die in beiden Modulen vorkommen:

| | |
| :--- | :--- |
| MII-SearchParameter-Profil | CRMI-Profile für verteilbare und veröffentlichbare StructureDefinitions; Wissensfähigkeiten; Versionsalgorithmus und Paket-Versionsrichtlinie; Paketquelle; Nutzungshinweis; Freigabe- und Geltungsdatum; Thema; Beitragende; CRMI-Lizenz |
| Veraltete MII-Lizenz-Extension | Dieselben StructureDefinition-Metadaten, mit einem Nutzungshinweis auf die CRMI License Extension |
| MII-Standorte-CodeSystem | CRMI-Profile für verteilbare und veröffentlichbare CodeSystems; Wissensfähigkeiten; Versionsalgorithmus und Paket-Versionsrichtlinie; Paketquelle; Freigabe- und Geltungsdatum; Thema; Beitragende; CRMI-Lizenz |
| Meta-CapabilityStatement | CRMI-Profile für verteilbare und veröffentlichbare CapabilityStatements; Wissensfähigkeiten; Versionsalgorithmus und Paket-Versionsrichtlinie; Paketquelle; Nutzungshinweis; Freigabe- und Geltungsdatum; Thema; Beitragende; CRMI-Lizenz |
| SearchParameter-Ressourcen | MII-SearchParameter-Profil; CRMI-Lizenz; Versionsalgorithmus und Paket-Versionsrichtlinie; Paketquelle |
| SearchParameter-Collection- und Transaction-Bundles | Paketquelle |
| Expansionsmanifest | CRMI Manifest Parameters-Profil |

Das Basismodul versieht außerdem logische Modelle und ValueSets mit CRMI-Metadaten. Meta definiert keine Ressourcen dieser Typen; daher werden hier keine klinischen oder terminologischen Artefakte des Basismoduls dupliziert. SearchParameter-Ressourcen sind dagegen Meta-spezifisch; das Basismodul enthält keine unmittelbar vergleichbare SearchParameter-Implementierung.

### Manifest und Reproduzierbarkeit

Kanonische Referenzen werden mit `pin-canonicals: pin-all` gepinnt. Die Terminologie-Expansion verwendet das [Meta-Expansionsmanifest](Parameters-mii-param-meta-manifest.md), das aus dem ImplementationGuide über `cqf-expansionParameters` verlinkt und über `path-expansion-params` sowie `pin-manifest` konfiguriert ist.

Das Manifest pinnt derzeit:

* SNOMED CT German Edition `20261115` (basierend auf der International Edition `20261001`);
* `artifact-version-policy-codes` Version `3.0.0`.

### Metadaten prüfen und nachnutzen

Die vollständigen maschinenlesbaren Metadaten stehen in den erzeugten JSON- und XML-Darstellungen der Artefakte sowie im [herunterladbaren FHIR-Paket](downloads.md). Die menschenlesbare Seite [Versionierung](version-history.md) erläutert das Release-Versionsschema.

