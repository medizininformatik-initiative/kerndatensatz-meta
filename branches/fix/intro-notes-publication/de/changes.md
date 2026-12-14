# Änderungshistorie - MII IG Meta v2027.0.0

* [**Inhaltsverzeichnis**](toc.md)
* **Änderungshistorie**

## Änderungshistorie

Diese Seite enthält Übersetzungen aus der Originalsprache, in der der Leitfaden verfasst wurde. Informationen zu diesen Übersetzungen und Anweisungen zum Abgeben von Feedback zu den Übersetzungen finden Sie [hier](translationinfo.md).

### Version 2027.0.0

**Datum:** 2026-12-14

Finale Version, freigegeben am 2026-12-08. Sie enthält den Release Candidate [2027.0.0-rc.1](#version-202700-rc1) und folgende Änderung:

* **Fixed:** Die `SearchParameter`-Ressource `ultrasound-color` (`mii-sp-meta-imaging-study-series-ultrasound-color`) fragte die Sub-Extension `ultrasoundPresent` ab, die die Bildgebungs-Extension `mii-ex-bildgebung-modalitaet-us` nicht definiert, und traf daher nie. Ihr Ausdruck verwendet jetzt die Sub-Extension `ultrasoundColor`.

### Version 2027.0.0-rc.1

**Datum:** 2026-12-14

* **Added:** Die `SearchParameter`-Ressourcen `body-weight` (`mii-sp-meta-imaging-study-bodyweight`) und `body-height` (`mii-sp-meta-imaging-study-bodyheight`) für `ImagingStudy`, beide vom Typ `reference` auf die `Observation` mit Körpergewicht bzw. Körpergröße der Patientin oder des Patienten. Sie sind Teil der Collection- und Transaction-Bundles und im CapabilityStatement aufgeführt. Siehe: [#293](https://github.com/medizininformatik-initiative/kerndatensatz-meta/pull/293)
* **Changed:** Das Expansionsmanifest und der Alias `$sct` pinnen die SNOMED CT German Edition `20261115` (basierend auf der International Edition `20261001`) statt der International Edition `20260701`, gemäß der [Terminology Version Policy](https://github.com/medizininformatik-initiative/kerndatensatz-meta/wiki/Terminology-Version-Policy).
* **Changed:** Abhängigkeit `hl7.terminology.r4`: `7.1.0` → `7.5.0`
* **Changed:** Abhängigkeit `hl7.fhir.uv.extensions.r4`: `5.2.0` → `5.4.1`
* **Changed:** Abhängigkeit `hl7.fhir.uv.crmi`: `2.0.0` → `3.0.0-ballot`
* **Changed:** Die Startseite nennt den Autor und, neu, die Mitwirkenden mit Namen und GitHub-Handle. Die Beitragenden-Metadaten der Konformitätsartefakte nennen Julian Saß als Autor und Redaktion (`artifact-author`, `artifact-editor`). Siehe: [#275](https://github.com/medizininformatik-initiative/kerndatensatz-meta/issues/275)
* **Added:** Die [Anleitung für Implementierende](implementer-guidance.md) erläutert, wie Modul-CapabilityStatements die Ergebnisparameter `_count`, `_summary` und `_elements` aufführen. Siehe: [#91](https://github.com/medizininformatik-initiative/kerndatensatz-meta/issues/91)
* **Changed:** Die [Metadaten-Übersicht](metadata.md) nennt das aktuelle Freigabedatum und die Metadaten, die das CapabilityStatement und die SearchParameter-Ressourcen tragen.
* **Added:** Eine Seite [Modulkonventionen](conventions.md) beschreibt, wie die KDS-Module Beispielinstanzen als Testdaten (`HTEST`) kennzeichnen und Lizenzen angeben.
* **Changed:** Der Urheberrechtshinweis auf der Startseite nennt die Medizininformatik-Initiative (MII) statt TMF e. V. Die Seite [Extensions](extensions.md) kennzeichnet MII EX Meta License Codeable als veraltet zugunsten der CRMI-Extension `crmi-license`.
* **Changed:** Das CapabilityStatement [MII CapabilityStatement Meta Server Capabilities](CapabilityStatement-mii-cps-meta-server-capabilities.md) hat eine eigentliche Beschreibung, `purpose`, `rest.documentation` und einen Verwendungshinweis (`artifact-usage`) statt der Platzhaltertexte aus der Migration („Review before use as a normative capability statement“). Es bleibt ein informatives Anforderungsdokument (`draft`, `experimental`). Siehe: [HDB-1014](https://hl7germany.atlassian.net/browse/HDB-1014)
* **Added:** Eine [Übersicht der Suchparameter](search-parameters.md) mit allen aktiven Suchparametern samt Ressourcentyp, Typ und FHIRPath-Ausdruck sowie den zurückgezogenen Suchparametern.
* **Added:** Das CapabilityStatement dokumentiert für jeden Suchparameter, den die Suchparameter-Tests in der CI abdecken, eine Beispielanfrage; siehe [MII CapabilityStatement Meta Server Capabilities](CapabilityStatement-mii-cps-meta-server-capabilities.md).
* **Removed:** Die `SearchParameter`-Ressourcen `verification-status` und `evidence-detail` für `Condition`, `has-member`, `focus` und `encounter` für `Observation` sowie `source` für `DeviceMetric` wurden `retired`, da sie identisch mit den Suchparametern des FHIR-Core-Standards sind. Sie sind nicht mehr Teil der Collection- und Transaction-Bundles.
* **Changed:** Die `SearchParameter`-Ressource `part-of` (`mii-sp-meta-medication-partof`) gilt nur noch für `MedicationAdministration`; für `MedicationStatement` gilt der Suchparameter `part-of` aus dem FHIR-Core-Standard.
* **Changed:** Das CapabilityStatement verweist nun statt auf die MII- auf die FHIR-Core-Definitionen für `verification-status` und `evidence-detail` an `Condition`, `has-member`, `focus` und `encounter` an `Observation`, `source` an `DeviceMetric` sowie `part-of` an `MedicationStatement`; siehe [MII CapabilityStatement Meta Server Capabilities](CapabilityStatement-mii-cps-meta-server-capabilities.md).

### Version 2027.0.0-ballot

**Datum:** 10.09.2026

* **Added:** Eine `SearchParameter`-Ressource `asserted-date` für `Condition.extension:assertedDate` (Standardextension `condition-assertedDate`), verwendet u. a. im Basis-Diagnose-Profil sowie im Onkologie- und MTB-Modul; siehe [Kerndatensatz-Suchparameter](artifacts.md#2).
* **Added:** Abhängigkeit `hl7.terminology.r4`: `7.1.0`
* **Added:** Abhängigkeit `hl7.fhir.uv.extensions.r4`: `5.2.0`
* **Added:** Abhängigkeit `hl7.fhir.uv.crmi`: `2.0.0`
* **Added:** Die Ressourcen enthalten nun CRMI-basierte Artefaktmetadaten.
* **Added:** Das Modul enthält nun eine CapabilityStatement-Ressource.

### Version 2026.0.0

**Datum:** 24.11.2025

* `Added`: Weitere `SearchParameter`-Ressourcen für `ImagingStudy`

### Version 2025.0.3

**Datum:** 04.11.2025

* `Removed`: Die `SearchParameter`-Ressource für `Specimen.collection.bodysite` wurde `retired`, da der Suchparameter bereits Bestandteil des FHIR-Core-Standards ist.

### Version 2025.0.2

**Datum:** 21.10.2025

* `Added`: `SearchParameter`-Ressource für Procedure OPS-Seitenlokalisation. Siehe: [Kerndatensatz Suchparameter](artifacts.md#2)

### Version 2025.0.1

**Datum:** 07.10.2025

* `Changed`: `CodeSystem`-Ressource `MII_CS_Meta_DIZ_Standorte` der Medizininformatik-Initiative Standorte aktualisiert. Siehe: [Medizininformatik-Initiative Standorte](CodeSystem-mii-cs-meta-diz-standorte.md)
* `Added`: `SearchParameter`-Ressourcen der Erweiterungsmodule Bildgebung und Dokument. Siehe: [Kerndatensatz Suchparameter](artifacts.md#2)

### Version 2025.0.0

**Datum:** 03.12.2024

* Der Status des `MII-Reference`-Profils wurde auf `retired` gesetzt. Dieses Profil soll nicht mehr verwendet werden.
* SearchParameter-Ressourcen aus Basis- und Erweiterungsmodulen werden nun zentral über das Meta-Modul veröffentlicht. Siehe: [Liste Kerndatensatz Suchparameter](artifacts.md#2)
* `MII_PR_Meta_SearchParameter`-Profil hinzugefügt. Dieses enthält die Mindestanforderungen, die Suchparameter in der MII erfüllen müssen.
* `MII_EX_Meta_License_Codeable`-Extension hinzugefügt. Diese Extension kann verwendet werden, um maschinenverarbeitbare Lizenzinformationen über im Kerndatensatz veröffentlichte Artefakte bereitzustellen.

