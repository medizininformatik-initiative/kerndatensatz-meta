# MII ImplementationGuide Ressource - MII IG Meta v2027.0.0

## MII ImplementationGuide Ressource

Diese Seite enthält Übersetzungen aus der Originalsprache, in der der Leitfaden verfasst wurde. Informationen zu diesen Übersetzungen und Anweisungen zum Abgeben von Feedback zu den Übersetzungen finden Sie [hier](translationinfo.md).

Diese ImplementationGuide-Ressource definiert die technischen Details dieser Publikation, einschließlich Abhängigkeiten und Veröffentlichungsparametern.

* [XML](../ImplementationGuide-mii-ig-meta.xml)
* [JSON](../ImplementationGuide-mii-ig-meta.json)

### Versionsübergreifende Analyse

This is an R4 IG. None of the features it uses are changed in R4B, so it can be used as is with R4B systems. Packages for both [R4 (de.medizininformatikinitiative.kerndatensatz.meta.r4)](../package.r4.tgz) and [R4B (de.medizininformatikinitiative.kerndatensatz.meta.r4b)](../package.r4b.tgz) are available.

### IG-Abhängigkeiten

Dieser IG enthält die folgenden Abhängigkeiten von anderen IGs.




> **Woher die Versionen kommen.** Jedes Paket der Tabelle ist direkt in [`sushi-config.yaml`](https://github.com/medizininformatik-initiative/kerndatensatz-meta/blob/main/sushi-config.yaml) (`dependencies:`) gepinnt — auch `hl7.terminology.r4` (THO) und `hl7.fhir.uv.extensions.r4`, und diese beiden mit Bedacht: Die [Automatik des IG Publishers](https://build.fhir.org/ig/FHIR/ig-guidance/versions.html#automatic-packages) liest ausschließlich die **eigene** Abhängigkeitsliste dieses Leitfadens; ohne direkten Pin würde jeder Build stillschweigend das jeweils aktuellste THO-/Extensions-Release injizieren — eine allein im MII-Meta-Paket gepinnte Version kann den Build nicht steuern (verifiziert im Publisher-Quellcode des gepinnten Release). Eine wöchentliche Prüfung warnt, wenn diese beiden Pins von den Vorgaben des gepinnten Meta-Pakets abweichen; die von einem konkreten Build verwendeten Versionen stehen in dessen `qa-versions.json`.

### Globale Profile

Dieser IG deklariert die folgenden globalen Profile — Profile, die für jede unter diesem Leitfaden ausgetauschte Instanz ihres Ressourcentyps gelten. Eine leere Tabelle bedeutet: Dieses Modul deklariert keine.

*There are no Global profiles defined*

### Urheberrechte

This publication includes IP covered under the following statements.

* This material derives from the HL7 Terminology (THO). THO is copyright ©1989+ Health Level Seven International and is made available under the CC0 designation. For more licensing information see: [https://terminology.hl7.org/license.html](https://terminology.hl7.org/license.html)

* [Artifact Version Policy Codes](http://terminology.hl7.org/7.5.0/CodeSystem-artifact-version-policy-codes.html): [Bundle/mii-exa-meta-searchparam-collection-bundle](Bundle-mii-exa-meta-searchparam-collection-bundle.md), [Bundle/mii-exa-meta-searchparam-transaction-bundle](Bundle-mii-exa-meta-searchparam-transaction-bundle.md)... Show 177 more, [MII_CPS_Meta_Server_Capabilities](CapabilityStatement-mii-cps-meta-server-capabilities.md), [MII_CS_Meta_DIZ_Standorte](CodeSystem-mii-cs-meta-diz-standorte.md), [MII_EX_Meta_License_Codeable](StructureDefinition-mii-ex-meta-license-codeable.md), [MII_PR_Meta_SearchParameter](StructureDefinition-mii-pr-meta-searchparameter.md), [MII_SP_Bildgebung_Composition_Section_Author](SearchParameter-mii-sp-meta-composition-section-author.md), [MII_SP_Bildgebung_Composition_Section_Title](SearchParameter-mii-sp-meta-composition-section-title.md), [MII_SP_Bildgebung_Description](SearchParameter-mii-sp-meta-description.md), [MII_SP_Bildgebung_Diagnostic_Report_Conclusion](SearchParameter-mii-sp-meta-diagnostic-report-conclusion.md), [MII_SP_Bildgebung_Imaging_Study_Bildgebungsgrund](SearchParameter-mii-sp-meta-imaging-study-bildgebungsgrund.md), [MII_SP_Bildgebung_Imaging_Study_Bodyheight](SearchParameter-mii-sp-meta-imaging-study-bodyheight.md), [MII_SP_Bildgebung_Imaging_Study_Bodyweight](SearchParameter-mii-sp-meta-imaging-study-bodyweight.md), [MII_SP_Bildgebung_Imaging_Study_Contrast_Bolus_Details](SearchParameter-mii-sp-meta-imaging-study-series-contrast-bolus-details.md), [MII_SP_Bildgebung_Imaging_Study_Instance_Burned_In_Annotation](SearchParameter-mii-sp-meta-imaging-study-instance-burned-in-annotation.md), [MII_SP_Bildgebung_Imaging_Study_Instance_Image_Type](SearchParameter-mii-sp-meta-imaging-study-instance-image-type.md), [MII_SP_Bildgebung_Imaging_Study_Instance_Number](SearchParameter-mii-sp-meta-imaging-study-instance-number.md), [MII_SP_Bildgebung_Imaging_Study_Instance_Pixel_Spacing_X](SearchParameter-mii-sp-meta-imaging-study-instance-pixel-x.md), [MII_SP_Bildgebung_Imaging_Study_Instance_Pixel_Spacing_Y](SearchParameter-mii-sp-meta-imaging-study-instance-pixel-y.md), [MII_SP_Bildgebung_Imaging_Study_Instance_Slice_Thickness](SearchParameter-mii-sp-meta-imaging-study-instance-slice-thickness.md), [MII_SP_Bildgebung_Imaging_Study_Modality](SearchParameter-mii-sp-meta-imaging-study-modality.md), [MII_SP_Bildgebung_Imaging_Study_Modality_Body_Site](SearchParameter-mii-sp-meta-imaging-study-modality-body-site.md), [MII_SP_Bildgebung_Imaging_Study_Number_Instances](SearchParameter-mii-sp-meta-imaging-study-number-instances.md), [MII_SP_Bildgebung_Imaging_Study_Number_Series](SearchParameter-mii-sp-meta-imaging-study-number-series.md), [MII_SP_Bildgebung_Imaging_Study_Procedure_Reference](SearchParameter-mii-sp-meta-imaging-study-procedure-reference.md), [MII_SP_Bildgebung_Imaging_Study_Radionuclide](SearchParameter-mii-sp-meta-imaging-study-series-radionuclide.md), [MII_SP_Bildgebung_Imaging_Study_Radiopharmaceutical](SearchParameter-mii-sp-meta-imaging-study-series-radiopharmaceutical.md), [MII_SP_Bildgebung_Imaging_Study_Series_CTDI_Volume](SearchParameter-mii-sp-meta-imaging-study-series-ctdi-volume.md), [MII_SP_Bildgebung_Imaging_Study_Series_Contrast_Bolus](SearchParameter-mii-sp-meta-imaging-study-series-contrast-bolus.md), [MII_SP_Bildgebung_Imaging_Study_Series_ConvolutionalKernel](SearchParameter-mii-sp-meta-imaging-study-series-convolutional-kernel.md), [MII_SP_Bildgebung_Imaging_Study_Series_Echo_Time](SearchParameter-mii-sp-meta-imaging-study-series-echo-time.md), [MII_SP_Bildgebung_Imaging_Study_Series_Exposure](SearchParameter-mii-sp-meta-imaging-study-series-exposure.md), [MII_SP_Bildgebung_Imaging_Study_Series_Exposure_Time](SearchParameter-mii-sp-meta-imaging-study-series-exposure-time.md), [MII_SP_Bildgebung_Imaging_Study_Series_Flip_Angle](SearchParameter-mii-sp-meta-imaging-study-series-flip-angle.md), [MII_SP_Bildgebung_Imaging_Study_Series_Inversion_Time](SearchParameter-mii-sp-meta-imaging-study-series-inversion-time.md), [MII_SP_Bildgebung_Imaging_Study_Series_KVP](SearchParameter-mii-sp-meta-imaging-study-series-kvp.md), [MII_SP_Bildgebung_Imaging_Study_Series_Laterality](SearchParameter-mii-sp-meta-imaging-study-series-laterality.md), [MII_SP_Bildgebung_Imaging_Study_Series_Magnetic_Field_Strength](SearchParameter-mii-sp-meta-imaging-study-series-magnetic-field-strength.md), [MII_SP_Bildgebung_Imaging_Study_Series_Number](SearchParameter-mii-sp-meta-imaging-study-series-number.md), [MII_SP_Bildgebung_Imaging_Study_Series_Pulse_Frequency](SearchParameter-mii-sp-meta-imaging-study-series-pulse-frequency.md), [MII_SP_Bildgebung_Imaging_Study_Series_Radionuclide_Half_Life](SearchParameter-mii-sp-meta-imaging-study-series-radionuclide-half-life.md), [MII_SP_Bildgebung_Imaging_Study_Series_Radionuclide_Total_Dose](SearchParameter-mii-sp-meta-imaging-study-series-radionuclide-total-dose.md), [MII_SP_Bildgebung_Imaging_Study_Series_Repetition_Time](SearchParameter-mii-sp-meta-imaging-study-series-repetition-time.md), [MII_SP_Bildgebung_Imaging_Study_Series_Scanning_Sequence](SearchParameter-mii-sp-meta-imaging-study-series-scanning-sequence.md), [MII_SP_Bildgebung_Imaging_Study_Series_Scanning_Sequence_Variant](SearchParameter-mii-sp-meta-imaging-study-series-scanning-sequence-variant.md), [MII_SP_Bildgebung_Imaging_Study_Series_Series_Type](SearchParameter-mii-sp-meta-imaging-study-series-series-type.md), [MII_SP_Bildgebung_Imaging_Study_Series_Slice_Thickness](SearchParameter-mii-sp-meta-imaging-study-series-slice-thickness.md), [MII_SP_Bildgebung_Imaging_Study_Series_Started](SearchParameter-mii-sp-meta-imaging-study-series-started.md), [MII_SP_Bildgebung_Imaging_Study_Series_Tracer_Exposure_Time](SearchParameter-mii-sp-meta-imaging-study-series-tracer-exposure-time.md), [MII_SP_Bildgebung_Imaging_Study_Series_Transducer_Frequency](SearchParameter-mii-sp-meta-imaging-study-series-transducer-frequency.md), [MII_SP_Bildgebung_Imaging_Study_Series_Transducer_Type](SearchParameter-mii-sp-meta-imaging-study-series-transducer-type.md), [MII_SP_Bildgebung_Imaging_Study_Series_Ultrasound_Color](SearchParameter-mii-sp-meta-imaging-study-series-ultrasound-color.md), [MII_SP_Bildgebung_Imaging_Study_Series_Units](SearchParameter-mii-sp-meta-imaging-study-series-units.md), [MII_SP_Bildgebung_Imaging_Study_Series_View_Position](SearchParameter-mii-sp-meta-imaging-study-series-view-position.md), [MII_SP_Bildgebung_Imaging_Study_Series_xRay_Tube_Current](SearchParameter-mii-sp-meta-imaging-study-series-xray-tube-current.md), [MII_SP_Bildgebung_Koerperstruktur_Location_Qualifier](SearchParameter-mii-sp-meta-body-structure-location-qualifier.md), [MII_SP_Bildgebung_Observation_Body_Structure](SearchParameter-mii-sp-meta-observation-body-structure.md), [MII_SP_Bildgebung_Observation_SOP_Instance_UID](SearchParameter-mii-sp-meta-observation-sop-instance-uid.md), [MII_SP_Bildgebung_Observation_Series_UID](SearchParameter-mii-sp-meta-observation-series-uid.md), [MII_SP_Bildgebung_Read_Procedure_Report](SearchParameter-mii-sp-meta-read-proc-report.md), [MII_SP_Bildgebung_Reason_Reference](SearchParameter-mii-sp-meta-reason-reference.md), [MII_SP_Bildgebung_Supporting_Info](SearchParameter-mii-sp-meta-supporting-info.md), [MII_SP_Meta_AdverseEvent_Encounter](SearchParameter-mii-sp-meta-adverseevent-encounter.md), [MII_SP_Meta_AdverseEvent_SuspectEntity_Instance](SearchParameter-mii-sp-meta-adverseevent-suspectentity-instance.md), [MII_SP_Meta_CarePlan_Addresses](SearchParameter-mii-sp-meta-careplan-addresses.md), [MII_SP_Meta_CarePlan_Contributor](SearchParameter-mii-sp-meta-careplan-contributor.md), [MII_SP_Meta_CarePlan_Created](SearchParameter-mii-sp-meta-careplan-created.md), [MII_SP_Meta_Composition_Attester_Mode](SearchParameter-mii-sp-meta-composition-attester-mode.md), [MII_SP_Meta_Composition_Custodian](SearchParameter-mii-sp-meta-composition-custodian.md), [MII_SP_Meta_Composition_RelatesTo_Code](SearchParameter-mii-sp-meta-composition-relatesto-code.md), [MII_SP_Meta_Condition_Asserted_Date](SearchParameter-mii-sp-meta-condition-asserted-date.md), [MII_SP_Meta_Condition_Evidence_Detail](SearchParameter-mii-sp-meta-condition-evidence-detail.md), [MII_SP_Meta_Condition_ICD10GM_Diagnosesicherheit](SearchParameter-mii-sp-meta-condition-icd10gm-diagnosesicherheit.md), [MII_SP_Meta_Condition_ICD10GM_Mehrfachcodierung](SearchParameter-mii-sp-meta-condition-icd10gm-mehrfachcodierung.md), [MII_SP_Meta_Condition_ICD10GM_Seitenlokalisation](SearchParameter-mii-sp-meta-condition-icd10gm-seitenlokalisation.md), [MII_SP_Meta_Condition_Verification_Status](SearchParameter-mii-sp-meta-condition-verification-status.md), [MII_SP_Meta_Consent_PolicyUri](SearchParameter-mii-sp-meta-consent-policyuri.md), [MII_SP_Meta_Consent_ProvisionCode](SearchParameter-mii-sp-meta-consent-provisioncode.md), [MII_SP_Meta_Consent_ProvisionCodePeriod](SearchParameter-mii-sp-meta-consent-provisioncodeperiod.md), [MII_SP_Meta_Consent_ProvisionCodeType](SearchParameter-mii-sp-meta-consent-provisioncodetype.md), [MII_SP_Meta_Consent_ProvisionPeriod](SearchParameter-mii-sp-meta-consent-provisionperiod.md), [MII_SP_Meta_Consent_ProvisionType](SearchParameter-mii-sp-meta-consent-provisiontype.md), [MII_SP_Meta_DeviceMetric_Source](SearchParameter-mii-sp-meta-devicemetric-source.md), [MII_SP_Meta_Device_Property_Type](SearchParameter-mii-sp-meta-device-property-type.md), [MII_SP_Meta_DiagnosticReport_ImagingStudy](SearchParameter-mii-sp-meta-diagnosticreport-imagingstudy.md), [MII_SP_Meta_DocumentReference_Attachment_Creation](SearchParameter-mii-sp-meta-dokument-documentreference-attachment-creation.md), [MII_SP_Meta_DocumentReference_Attachment_Size](SearchParameter-mii-sp-meta-documentreference-attachment-size.md), [MII_SP_Meta_DocumentReference_Attachment_Title](SearchParameter-mii-sp-meta-documentreference-attachment-title.md), [MII_SP_Meta_DocumentReference_Document_Status](SearchParameter-mii-sp-meta-dokument-documentreference-doc-status.md), [MII_SP_Meta_DocumentReference_NLP_Processing_Status](SearchParameter-mii-sp-meta-dokument-documentreference-nlp-processing-status.md), [MII_SP_Meta_Encounter_Aufnahmegrund_DritteStelle](SearchParameter-mii-sp-meta-encounter-aufnahmegrund-drittestelle.md), [MII_SP_Meta_Encounter_Aufnahmegrund_ErsteUndZweiteStelle](SearchParameter-mii-sp-meta-encounter-aufnahmegrund-ersteundzweitestelle.md), [MII_SP_Meta_Encounter_Aufnahmegrund_VierteStelle](SearchParameter-mii-sp-meta-encounter-aufnahmegrund-viertestelle.md), [MII_SP_Meta_Encounter_DiagnosisUse](SearchParameter-mii-sp-meta-encounter-diagnosis-use.md), [MII_SP_Meta_Encounter_Entlassungsgrund_DritteStelle](SearchParameter-mii-sp-meta-encounter-entlassungsgrund-drittestelle.md), [MII_SP_Meta_Encounter_Entlassungsgrund_ErsteUndZweiteStelle](SearchParameter-mii-sp-meta-encounter-entlassungsgrund-ersteundzweitestelle.md), [MII_SP_Meta_Encounter_Hospitalization_AdmitSource](SearchParameter-mii-sp-meta-encounter-hospitalization-admitsource.md), [MII_SP_Meta_Encounter_Location_PhysicalType](SearchParameter-mii-sp-meta-encounter-location-physical-type.md), [MII_SP_Meta_Encounter_ServiceType](SearchParameter-mii-sp-meta-encounter-servicetype.md), [MII_SP_Meta_EvidenceVariable_Characteristic_Description](SearchParameter-mii-sp-meta-evidencevariable-characteristic-description.md), [MII_SP_Meta_FamilyMemberHistory_ReasonCode](SearchParameter-mii-sp-meta-familymemberhistory-reasoncode.md), [MII_SP_Meta_FamilyMemberHistory_ReasonReference](SearchParameter-mii-sp-meta-familymemberhistory-reasonreference.md), [MII_SP_Meta_Library_Quellregister](SearchParameter-mii-sp-meta-library-quellregister.md), [MII_SP_Meta_Library_RelatedArtifact_Url](SearchParameter-mii-sp-meta-library-relatedartifact-url.md), [MII_SP_Meta_Media_PartOf](SearchParameter-mii-sp-meta-media-partof.md), [MII_SP_Meta_Medication_Dosage_DoseQuantity](SearchParameter-mii-sp-meta-medication-dosage-dosequantity.md), [MII_SP_Meta_Medication_Dosage_DoseRange](SearchParameter-mii-sp-meta-medication-dosage-doserange.md), [MII_SP_Meta_Medication_Dosage_DoseRangeHigh](SearchParameter-mii-sp-meta-medication-dosage-doserange-high.md), [MII_SP_Meta_Medication_Dosage_DoseRangeLow](SearchParameter-mii-sp-meta-medication-dosage-doserange-low.md), [MII_SP_Meta_Medication_Dosage_RateQuantity](SearchParameter-mii-sp-meta-medication-dosage-ratequantity.md), [MII_SP_Meta_Medication_Dosage_RateRange](SearchParameter-mii-sp-meta-medication-dosage-raterange.md), [MII_SP_Meta_Medication_Dosage_RateRangeHigh](SearchParameter-mii-sp-meta-medication-dosage-raterange-high.md), [MII_SP_Meta_Medication_Dosage_RateRangeLow](SearchParameter-mii-sp-meta-medication-dosage-raterange-low.md), [MII_SP_Meta_Medication_Dosage_RateRatio](SearchParameter-mii-sp-meta-medication-dosage-rateratio.md), [MII_SP_Meta_Medication_Dosage_RateRatioDenominator](SearchParameter-mii-sp-meta-medication-dosage-rateratio-denominator.md), [MII_SP_Meta_Medication_Dosage_RateRatioNumerator](SearchParameter-mii-sp-meta-medication-dosage-rateratio-numerator.md), [MII_SP_Meta_Medication_Dosage_Route](SearchParameter-mii-sp-meta-medication-dosage-route.md), [MII_SP_Meta_Medication_Dosage_Site](SearchParameter-mii-sp-meta-medication-dosage-site.md), [MII_SP_Meta_Medication_Ingredient_Strength](SearchParameter-mii-sp-meta-medication-ingredient-strength.md), [MII_SP_Meta_Medication_Ingredient_Strength_Denominator](SearchParameter-mii-sp-meta-medication-ingredient-strength-denominator.md), [MII_SP_Meta_Medication_Ingredient_Strength_Numerator](SearchParameter-mii-sp-meta-medication-ingredient-strength-numerator.md), [MII_SP_Meta_Medication_List_Mode](SearchParameter-mii-sp-meta-medication-list-mode.md), [MII_SP_Meta_Medication_PartOf](SearchParameter-mii-sp-meta-medication-partof.md), [MII_SP_Meta_Medication_ReasonReference](SearchParameter-mii-sp-meta-medication-reasonreference.md), [MII_SP_Meta_Observation_BodySite](SearchParameter-mii-sp-meta-observation-bodysite.md), [MII_SP_Meta_Observation_Component_Interpretation](SearchParameter-mii-sp-meta-observation-component-interpretation.md), [MII_SP_Meta_Observation_Encounter](SearchParameter-mii-sp-meta-observation-encounter.md), [MII_SP_Meta_Observation_Focus](SearchParameter-mii-sp-meta-observation-focus.md), [MII_SP_Meta_Observation_Interpretation](SearchParameter-mii-sp-meta-observation-interpretation.md), [MII_SP_Meta_Observation_Issued](SearchParameter-mii-sp-meta-observation-issued.md), [MII_SP_Meta_Observation_ReferenceRange](SearchParameter-mii-sp-meta-observation-referencerange.md), [MII_SP_Meta_Observation_ReferenceRange_High](SearchParameter-mii-sp-meta-observation-referencerange-high.md), [MII_SP_Meta_Observation_ReferenceRange_Low](SearchParameter-mii-sp-meta-observation-referencerange-low.md), [MII_SP_Meta_Observation_Value_Ratio](SearchParameter-mii-sp-meta-observation-value-ratio.md), [MII_SP_Meta_Observation_Value_Ratio_Denominator](SearchParameter-mii-sp-meta-observation-value-ratio-denominator.md), [MII_SP_Meta_Observation_Value_Ratio_Numerator](SearchParameter-mii-sp-meta-observation-value-ratio-numerator.md), [MII_SP_Meta_Observation_hasMember](SearchParameter-mii-sp-meta-observation-hasmember.md), [MII_SP_Meta_Patient_AssignerPID](SearchParameter-mii-sp-meta-patient-assignerpid.md), [MII_SP_Meta_Patient_Gemeindeschluessel](SearchParameter-mii-sp-meta-patient-gemeindeschluessel.md), [MII_SP_Meta_Patient_Hausnummer](SearchParameter-mii-sp-meta-patient-hausnummer.md), [MII_SP_Meta_Patient_OtherAmtlich](SearchParameter-mii-sp-meta-patient-otheramtlich.md), [MII_SP_Meta_Patient_Postfach](SearchParameter-mii-sp-meta-patient-postfach.md), [MII_SP_Meta_Patient_Prefix](SearchParameter-mii-sp-meta-patient-prefix.md), [MII_SP_Meta_Patient_PrefixQualifier](SearchParameter-mii-sp-meta-patient-prefixqualifier.md), [MII_SP_Meta_Patient_Stadtteil](SearchParameter-mii-sp-meta-patient-stadtteil.md), [MII_SP_Meta_Patient_Strasse](SearchParameter-mii-sp-meta-patient-strasse.md), [MII_SP_Meta_Person_Adresszusatz](SearchParameter-mii-sp-meta-patient-adresszusatz.md), [MII_SP_Meta_Procedure_BodySite](SearchParameter-mii-sp-meta-procedure-bodysite.md), [MII_SP_Meta_Procedure_Complication](SearchParameter-mii-sp-meta-procedure-complication.md), [MII_SP_Meta_Procedure_Dokumentationsdatum](SearchParameter-mii-sp-meta-procedure-dokumentationsdatum.md), [MII_SP_Meta_Procedure_Durchfuehrungsabsicht](SearchParameter-mii-sp-meta-procedure-durchfuehrungsabsicht.md), [MII_SP_Meta_Procedure_OPS_Seitenlokalisation](SearchParameter-mii-sp-meta-procedure-ops-seitenlokalisation.md), [MII_SP_Meta_Procedure_Outcome](SearchParameter-mii-sp-meta-procedure-outcome.md), [MII_SP_Meta_Procedure_Recorder](SearchParameter-mii-sp-meta-procedure-recorder.md), [MII_SP_Meta_ResearchStudy_Akronym](SearchParameter-mii-sp-meta-researchstudy-akronym.md), [MII_SP_Meta_ResearchStudy_Arm_Name](SearchParameter-mii-sp-meta-researchstudy-arm-name.md), [MII_SP_Meta_ResearchStudy_Finanzierung](SearchParameter-mii-sp-meta-researchstudy-finanzierung.md), [MII_SP_Meta_ResearchStudy_Label](SearchParameter-mii-sp-meta-researchstudy-label.md), [MII_SP_Meta_ResearchStudy_Rekrutierungsstand](SearchParameter-mii-sp-meta-researchstudy-rekrutierungsstand.md), [MII_SP_Meta_ResearchStudy_RekrutierungsstandDatum](SearchParameter-mii-sp-meta-researchstudy-rekrutierungsstand-datum.md), [MII_SP_Meta_ResearchStudy_RekrutierungsstandGenauigkeit](SearchParameter-mii-sp-meta-researchstudy-rekrutierungsstand-genauigkeit.md), [MII_SP_Meta_ResearchStudy_Rekrutierungsstart](SearchParameter-mii-sp-meta-researchstudy-rekrutierungsstart.md), [MII_SP_Meta_ResearchStudy_Rekrutierungsziel](SearchParameter-mii-sp-meta-researchstudy-rekrutierungsziel.md), [MII_SP_Meta_ResearchStudy_Studienregister](SearchParameter-mii-sp-meta-researchstudy-studienregister.md), [MII_SP_Meta_ResearchSubject_Consent](SearchParameter-mii-sp-meta-researchsubject-consent.md), [MII_SP_Meta_ServiceRequest_ReasonCode](SearchParameter-mii-sp-meta-servicerequest-reasoncode.md), [MII_SP_Meta_ServiceRequest_ReasonReference](SearchParameter-mii-sp-meta-servicerequest-reasonreference.md), [MII_SP_Meta_ServiceRequest_SupportingInfo](SearchParameter-mii-sp-meta-servicerequest-supportinginfo.md), [MII_SP_Meta_Specimen_Collection_Body_Site](SearchParameter-mii-sp-meta-specimen-collection-body-site.md), [MII_SP_Meta_Specimen_Collection_Method](SearchParameter-mii-sp-meta-specimen-collection-method.md), [MII_SP_Meta_Specimen_Container_Additive](SearchParameter-mii-sp-meta-specimen-container-additive.md), [MII_SP_Meta_Specimen_Diagnose](SearchParameter-mii-sp-meta-specimen-diagnose.md), [MII_SP_Meta_Specimen_Processing_Additive](SearchParameter-mii-sp-meta-specimen-processing-additive.md), [MII_SP_Meta_Specimen_Processing_Date](SearchParameter-mii-sp-meta-specimen-processing-date.md), [MII_SP_Meta_Specimen_Processing_Procedure](SearchParameter-mii-sp-meta-specimen-processing-procedure.md), [MII_SP_Meta_Specimen_Request](SearchParameter-mii-sp-meta-specimen-request.md), [MII_SP_Meta_Task_For](SearchParameter-mii-sp-meta-task-for.md), [MII_SP_Meta_Task_ReasonCode](SearchParameter-mii-sp-meta-task-reasoncode.md) and [MII_SP_Meta_Task_ReasonReference](SearchParameter-mii-sp-meta-task-reasonreference.md)


### IG-Parametereinstellungen und Expansionsparameter

Expansionsparameter sind Query-Parameter, die an eine `ValueSet`- `$expand`-Operation übergeben werden können, um zu steuern, wie das ValueSet expandiert wird — also wie die vollständige Liste der Codes aus der ValueSet-Definition erzeugt wird. Die für diesen IG verwendeten [IG-Parameter](https://hl7.org/fhir/tools/en/CodeSystem-ig-parameters.html) sind in [`sushi-config.yaml`](https://github.com/medizininformatik-initiative/kerndatensatz-meta/blob/main/sushi-config.yaml) (`parameters:`) deklariert. Dieses Modul pinnt seine Expansionsparameter über das [Meta-Expansionsmanifest](Parameters-mii-param-meta-manifest.md); siehe die [Metadaten-Übersicht](metadata.md).



## Resource Content

```json
{
  "resourceType" : "ImplementationGuide",
  "id" : "mii-ig-meta",
  "meta" : {
    "profile" : ["http://hl7.org/fhir/uv/crmi/StructureDefinition/crmi-shareableimplementationguide",
    "http://hl7.org/fhir/uv/crmi/StructureDefinition/crmi-publishableimplementationguide",
    "http://hl7.org/fhir/uv/crmi/StructureDefinition/crmi-implementationguide"]
  },
  "language" : "en",
  "extension" : [{
    "url" : "http://hl7.org/fhir/StructureDefinition/resource-approvalDate",
    "valueDate" : "2026-12-08"
  },
  {
    "url" : "http://hl7.org/fhir/StructureDefinition/cqf-knowledgeCapability",
    "valueCode" : "shareable"
  },
  {
    "url" : "http://hl7.org/fhir/StructureDefinition/cqf-knowledgeCapability",
    "valueCode" : "publishable"
  },
  {
    "extension" : [{
      "url" : "packageId",
      "valueId" : "de.medizininformatikinitiative.kerndatensatz.meta"
    },
    {
      "url" : "version",
      "valueString" : "2027.0.0"
    },
    {
      "url" : "uri",
      "valueUri" : "https://www.medizininformatik-initiative.de/fhir/modul-meta"
    }],
    "url" : "http://hl7.org/fhir/StructureDefinition/package-source"
  },
  {
    "url" : "http://hl7.org/fhir/StructureDefinition/resource-effectivePeriod",
    "valuePeriod" : {
      "start" : "2027"
    }
  },
  {
    "url" : "http://hl7.org/fhir/StructureDefinition/artifact-author",
    "valueContactDetail" : {
      "name" : "Julian Saß",
      "telecom" : [{
        "system" : "email",
        "value" : "julian.sass@charite.de"
      }]
    }
  },
  {
    "url" : "http://hl7.org/fhir/StructureDefinition/artifact-editor",
    "valueContactDetail" : {
      "name" : "Taskforce Core Data Set"
    }
  },
  {
    "url" : "http://hl7.org/fhir/StructureDefinition/artifact-reviewer",
    "valueContactDetail" : {
      "name" : "Interoperability Working Group",
      "telecom" : [{
        "system" : "url",
        "value" : "https://www.medizininformatik-initiative.de/en/collaboration/interoperability-working-group"
      }]
    }
  },
  {
    "url" : "http://hl7.org/fhir/StructureDefinition/artifact-reviewer",
    "valueContactDetail" : {
      "name" : "National Steering Committee",
      "telecom" : [{
        "system" : "url",
        "value" : "https://www.medizininformatik-initiative.de/en/collaboration/national-steering-committee"
      }]
    }
  },
  {
    "url" : "http://hl7.org/fhir/StructureDefinition/artifact-endorser",
    "valueContactDetail" : {
      "name" : "Interoperability Working Group",
      "telecom" : [{
        "system" : "url",
        "value" : "https://www.medizininformatik-initiative.de/en/collaboration/interoperability-working-group"
      }]
    }
  },
  {
    "url" : "http://hl7.org/fhir/StructureDefinition/artifact-endorser",
    "valueContactDetail" : {
      "name" : "National Steering Committee",
      "telecom" : [{
        "system" : "url",
        "value" : "https://www.medizininformatik-initiative.de/en/collaboration/national-steering-committee"
      }]
    }
  },
  {
    "url" : "http://hl7.org/fhir/StructureDefinition/cqf-expansionParameters",
    "valueReference" : {
      "reference" : "Parameters/mii-param-meta-manifest"
    }
  },
  {
    "url" : "http://hl7.org/fhir/StructureDefinition/artifact-versionAlgorithm",
    "valueCoding" : {
      "system" : "http://hl7.org/fhir/version-algorithm",
      "code" : "semver"
    }
  },
  {
    "url" : "http://hl7.org/fhir/StructureDefinition/artifact-usage",
    "valueMarkdown" : "Use this ImplementationGuide resource as a computable definition of all the parts of the corresponding module of the Medical Informatics Initiative core data set."
  },
  {
    "url" : "http://hl7.org/fhir/StructureDefinition/artifact-purpose",
    "valueMarkdown" : "Provide the computable publication unit for the MII Core Dataset Meta module, enabling implementers to discover, validate, version, and apply the specification consistently."
  },
  {
    "url" : "http://hl7.org/fhir/StructureDefinition/artifact-topic",
    "valueCodeableConcept" : {
      "coding" : [{
        "system" : "http://ncicb.nci.nih.gov/xml/owl/EVS/Thesaurus.owl",
        "code" : "C80260"
      }]
    }
  }],
  "url" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/ImplementationGuide/mii-ig-meta",
  "version" : "2027.0.0",
  "name" : "MII_IG_Meta",
  "title" : "MII IG Meta",
  "status" : "active",
  "experimental" : false,
  "date" : "2026-12-14",
  "publisher" : "NUM-DIZ",
  "_publisher" : {
    "extension" : [{
      "extension" : [{
        "url" : "lang",
        "valueCode" : "de"
      },
      {
        "url" : "content",
        "valueString" : "NUM-DIZ"
      }],
      "url" : "http://hl7.org/fhir/StructureDefinition/translation"
    }]
  },
  "contact" : [{
    "name" : "NUM-DIZ",
    "telecom" : [{
      "system" : "url",
      "value" : "https://www.netzwerk-universitaetsmedizin.de"
    }]
  }],
  "description" : "The Meta module contains foundational artifacts used by all other MII implementation guides.",
  "jurisdiction" : [{
    "coding" : [{
      "system" : "urn:iso:std:iso:3166",
      "code" : "DE",
      "display" : "Germany"
    }]
  }],
  "packageId" : "de.medizininformatikinitiative.kerndatensatz.meta",
  "license" : "CC-BY-4.0",
  "fhirVersion" : ["4.0.1"],
  "dependsOn" : [{
    "id" : "hl7_fhir_uv_crmi",
    "uri" : "http://hl7.org/fhir/uv/crmi/ImplementationGuide/hl7.fhir.uv.crmi",
    "packageId" : "hl7.fhir.uv.crmi",
    "version" : "3.0.0-ballot"
  },
  {
    "id" : "hl7_terminology_r4",
    "uri" : "http://terminology.hl7.org/ImplementationGuide/hl7.terminology",
    "packageId" : "hl7.terminology.r4",
    "version" : "7.5.0"
  },
  {
    "id" : "hl7_fhir_uv_extensions_r4",
    "uri" : "http://hl7.org/fhir/extensions/ImplementationGuide/hl7.fhir.uv.extensions",
    "packageId" : "hl7.fhir.uv.extensions.r4",
    "version" : "5.4.1"
  }],
  "definition" : {
    "extension" : [{
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/expansion-parameters",
      "valueReference" : {
        "reference" : "Parameters/expansion-parameters"
      }
    },
    {
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-internal-dependency",
      "valueCode" : "hl7.fhir.uv.tools.r4#1.3.1"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "copyrightyear"
      },
      {
        "url" : "value",
        "valueString" : "2019+"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "releaselabel"
      },
      {
        "url" : "value",
        "valueString" : "ci-build"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "i18n-default-lang"
      },
      {
        "url" : "value",
        "valueString" : "en"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "i18n-lang"
      },
      {
        "url" : "value",
        "valueString" : "de"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "translation-sources"
      },
      {
        "url" : "value",
        "valueString" : "input/translations/de"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "excludexml"
      },
      {
        "url" : "value",
        "valueString" : "false"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "excludejson"
      },
      {
        "url" : "value",
        "valueString" : "false"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "excludettl"
      },
      {
        "url" : "value",
        "valueString" : "true"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "excludemap"
      },
      {
        "url" : "value",
        "valueString" : "false"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "logging"
      },
      {
        "url" : "value",
        "valueString" : "init"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "logging"
      },
      {
        "url" : "value",
        "valueString" : "progress"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "logging"
      },
      {
        "url" : "value",
        "valueString" : "context"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "logging"
      },
      {
        "url" : "value",
        "valueString" : "html"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "logging"
      },
      {
        "url" : "value",
        "valueString" : "tx"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "pin-canonicals"
      },
      {
        "url" : "value",
        "valueString" : "pin-all"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "path-expansion-params"
      },
      {
        "url" : "value",
        "valueString" : "../../input/resources/Parameters-expansion-manifest.json"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "pin-manifest"
      },
      {
        "url" : "value",
        "valueString" : "mii-param-meta-manifest"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "suppress-mappings"
      },
      {
        "url" : "value",
        "valueString" : "http://hl7.org/v3"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "suppress-mappings"
      },
      {
        "url" : "value",
        "valueString" : "http://hl7.org/v3/cda"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "special-url"
      },
      {
        "url" : "value",
        "valueString" : "https://www.medizininformatik-initiative.de/fhir/core/CodeSystem/core-location-identifier"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "autoload-resources"
      },
      {
        "url" : "value",
        "valueString" : "true"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "path-liquid-template"
      },
      {
        "url" : "value",
        "valueString" : "template/liquid"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "path-liquid-template"
      },
      {
        "url" : "value",
        "valueString" : "input/liquid"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "path-image-source"
      },
      {
        "url" : "value",
        "valueString" : "input/images-source"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "path-image-source"
      },
      {
        "url" : "value",
        "valueString" : "template/images-source"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "path-qa"
      },
      {
        "url" : "value",
        "valueString" : "temp/qa"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "path-temp"
      },
      {
        "url" : "value",
        "valueString" : "temp/pages"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "path-output"
      },
      {
        "url" : "value",
        "valueString" : "output"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "path-suppressed-warnings"
      },
      {
        "url" : "value",
        "valueString" : "input/ignoreWarnings.txt"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "path-history"
      },
      {
        "url" : "value",
        "valueString" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/history.html"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "template-html"
      },
      {
        "url" : "value",
        "valueString" : "template-page.html"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "template-md"
      },
      {
        "url" : "value",
        "valueString" : "template-page-md.html"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "apply-contact"
      },
      {
        "url" : "value",
        "valueString" : "true"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "apply-context"
      },
      {
        "url" : "value",
        "valueString" : "true"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "apply-copyright"
      },
      {
        "url" : "value",
        "valueString" : "true"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "apply-jurisdiction"
      },
      {
        "url" : "value",
        "valueString" : "true"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "apply-license"
      },
      {
        "url" : "value",
        "valueString" : "true"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "apply-publisher"
      },
      {
        "url" : "value",
        "valueString" : "true"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "apply-version"
      },
      {
        "url" : "value",
        "valueString" : "true"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "apply-wg"
      },
      {
        "url" : "value",
        "valueString" : "true"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "active-tables"
      },
      {
        "url" : "value",
        "valueString" : "true"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "fmm-definition"
      },
      {
        "url" : "value",
        "valueString" : "http://hl7.org/fhir/versions.html#maturity"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "propagate-status"
      },
      {
        "url" : "value",
        "valueString" : "true"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "excludelogbinaryformat"
      },
      {
        "url" : "value",
        "valueString" : "true"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "tabbed-snapshots"
      },
      {
        "url" : "value",
        "valueString" : "true"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "wantGen-ttl"
      },
      {
        "url" : "value",
        "valueString" : "false"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    },
    {
      "extension" : [{
        "url" : "code",
        "valueCode" : "wantGen-ttl-html"
      },
      {
        "url" : "value",
        "valueString" : "false"
      }],
      "url" : "http://hl7.org/fhir/tools/StructureDefinition/ig-parameter"
    }],
    "resource" : [{
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "CapabilityStatement"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "CapabilityStatement-mii-cps-meta-server-capabilities.html"
      }],
      "reference" : {
        "reference" : "CapabilityStatement/mii-cps-meta-server-capabilities"
      },
      "name" : "MII CapabilityStatement Meta Server Capabilities",
      "description" : "Requirements CapabilityStatement listing the resource types and the SearchParameters defined by the Meta module. It is informative and does not define normative server requirements; the CapabilityStatements of the individual MII modules reference these SearchParameters.",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "CodeSystem"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "CodeSystem-mii-cs-meta-diz-standorte.html"
      }],
      "reference" : {
        "reference" : "CodeSystem/mii-cs-meta-diz-standorte"
      },
      "name" : "MII CS Meta DIZ Standorte",
      "description" : "Medizininformatik-Initiative Standorte",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "StructureDefinition:extension"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "StructureDefinition-mii-ex-meta-license-codeable.html"
      }],
      "reference" : {
        "reference" : "StructureDefinition/mii-ex-meta-license-codeable"
      },
      "name" : "MII EX Meta License Codeable",
      "description" : "This extension may be used to provide machine-processable license information about the set of data described by this resource.\nThe extension is a R4-compatible version of the FHIR for FAIR R4B IG Licence Terms as CodeableConcept extension.",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "Bundle"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "Bundle-mii-exa-meta-searchparam-collection-bundle.html"
      }],
      "reference" : {
        "reference" : "Bundle/mii-exa-meta-searchparam-collection-bundle"
      },
      "name" : "MII Meta SearchParameter Collection Bundle",
      "description" : "Collection bundle containing the SearchParameter resources published by the MII Meta module.",
      "exampleBoolean" : true
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "Bundle"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "Bundle-mii-exa-meta-searchparam-transaction-bundle.html"
      }],
      "reference" : {
        "reference" : "Bundle/mii-exa-meta-searchparam-transaction-bundle"
      },
      "name" : "MII Meta SearchParameter Transaction Bundle",
      "description" : "Transaction bundle containing the SearchParameter resources published by the MII Meta module for convenient import into a FHIR server.",
      "exampleBoolean" : true
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "StructureDefinition:resource"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "StructureDefinition-mii-pr-meta-searchparameter.html"
      }],
      "reference" : {
        "reference" : "StructureDefinition/mii-pr-meta-searchparameter"
      },
      "name" : "MII PR Meta SearchParameter",
      "description" : "Das Profil legt die Mindestanforderungen fest, die SearchParameter-Ressourcen im Kerndatensatz erfüllen müssen.",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "Parameters"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "Parameters-mii-param-meta-manifest.html"
      }],
      "reference" : {
        "reference" : "Parameters/mii-param-meta-manifest"
      },
      "name" : "mii-param-meta-manifest",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-adverseevent-encounter.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-adverseevent-encounter"
      },
      "name" : "mii-sp-meta-adverseevent-encounter",
      "description" : "SearchParameter for AdverseEvent.encounter",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-adverseevent-suspectentity-instance.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-adverseevent-suspectentity-instance"
      },
      "name" : "mii-sp-meta-adverseevent-suspectentity-instance",
      "description" : "SearchParameter for AdverseEvent.suspectEntity.instance",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-body-structure-location-qualifier.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-body-structure-location-qualifier"
      },
      "name" : "mii-sp-meta-body-structure-location-qualifier",
      "description" : "Suchparameter für BodyStructure.locationQualifier",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-careplan-addresses.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-careplan-addresses"
      },
      "name" : "mii-sp-meta-careplan-addresses",
      "description" : "SearchParameter for CarePlan.addresses",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-careplan-contributor.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-careplan-contributor"
      },
      "name" : "mii-sp-meta-careplan-contributor",
      "description" : "SearchParameter for CarePlan.contributor",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-careplan-created.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-careplan-created"
      },
      "name" : "mii-sp-meta-careplan-created",
      "description" : "SearchParameter for CarePlan.created",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-composition-attester-mode.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-composition-attester-mode"
      },
      "name" : "mii-sp-meta-composition-attester-mode",
      "description" : "SearchParameter for Composition.attester.mode",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-composition-custodian.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-composition-custodian"
      },
      "name" : "mii-sp-meta-composition-custodian",
      "description" : "SearchParameter for Composition.custodian",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-composition-relatesto-code.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-composition-relatesto-code"
      },
      "name" : "mii-sp-meta-composition-relatesto-code",
      "description" : "SearchParameter for Composition.relatesTo.code",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-composition-section-author.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-composition-section-author"
      },
      "name" : "mii-sp-meta-composition-section-author",
      "description" : "Suchparameter für Composition.section.author",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-composition-section-title.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-composition-section-title"
      },
      "name" : "mii-sp-meta-composition-section-title",
      "description" : "Suchparameter für Composition.section.title",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-condition-asserted-date.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-condition-asserted-date"
      },
      "name" : "mii-sp-meta-condition-asserted-date",
      "description" : "Suchparameter für Condition.extension:assertedDate (Standardextension http://hl7.org/fhir/StructureDefinition/condition-assertedDate)",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-condition-evidence-detail.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-condition-evidence-detail"
      },
      "name" : "mii-sp-meta-condition-evidence-detail",
      "description" : "SearchParameter for Condition.evidence.detail",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-condition-icd10gm-diagnosesicherheit.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-condition-icd10gm-diagnosesicherheit"
      },
      "name" : "mii-sp-meta-condition-icd10gm-diagnosesicherheit",
      "description" : "Suchparameter für Condition.code.coding:icd10-gm.extension:Diagnosesicherheit",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-condition-icd10gm-mehrfachcodierung.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-condition-icd10gm-mehrfachcodierung"
      },
      "name" : "mii-sp-meta-condition-icd10gm-mehrfachcodierung",
      "description" : "Suchparameter für Condition.code.coding:icd10-gm.extension:Mehrfachcodierungs-Kennzeichen",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-condition-icd10gm-seitenlokalisation.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-condition-icd10gm-seitenlokalisation"
      },
      "name" : "mii-sp-meta-condition-icd10gm-seitenlokalisation",
      "description" : "Suchparameter für Condition.code.coding:icd10-gm.extension:Seitenlokalisation",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-condition-verification-status.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-condition-verification-status"
      },
      "name" : "mii-sp-meta-condition-verification-status",
      "description" : "SearchParameter for Condition.verificationStatus",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-consent-policyuri.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-consent-policyuri"
      },
      "name" : "mii-sp-meta-consent-policyuri",
      "description" : "Suche in der Policy URI (versionsspezifische Policy / Broad Consent)",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-consent-provisioncode.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-consent-provisioncode"
      },
      "name" : "mii-sp-meta-consent-provisioncode",
      "description" : "Suche im Code der Provision",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-consent-provisioncodeperiod.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-consent-provisioncodeperiod"
      },
      "name" : "mii-sp-meta-consent-provisioncodeperiod",
      "description" : "Composite-Suche nach Zeitraum (period) einer bestimmten, durch einen Code definierten, Provision.",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-consent-provisioncodetype.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-consent-provisioncodetype"
      },
      "name" : "mii-sp-meta-consent-provisioncodetype",
      "description" : "Composite-Suche nach Typ (type) einer bestimmten, durch einen Code definierten, Provision.",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-consent-provisionperiod.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-consent-provisionperiod"
      },
      "name" : "mii-sp-meta-consent-provisionperiod",
      "description" : "Suche im Zeitraum der Provision. Dieser Suchparameter bezieht sich explizit auf die zweite Verschachtelungsebene von provision.",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-consent-provisiontype.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-consent-provisiontype"
      },
      "name" : "mii-sp-meta-consent-provisiontype",
      "description" : "Suche im Typ der Provision (permit, deny).",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-description.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-description"
      },
      "name" : "mii-sp-meta-description",
      "description" : "Suchparameter für CarePlan.description | ImagingStudy.description | ImagingStudy.series.description",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-device-property-type.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-device-property-type"
      },
      "name" : "mii-sp-meta-device-property-type",
      "description" : "Suchparameter für Device.property.type",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-devicemetric-source.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-devicemetric-source"
      },
      "name" : "mii-sp-meta-devicemetric-source",
      "description" : "Suchparameter für DeviceMetric.source",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-diagnostic-report-conclusion.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-diagnostic-report-conclusion"
      },
      "name" : "mii-sp-meta-diagnostic-report-conclusion",
      "description" : "Suchparameter für DiagnosticReport.conclusion",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-diagnosticreport-imagingstudy.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-diagnosticreport-imagingstudy"
      },
      "name" : "mii-sp-meta-diagnosticreport-imagingstudy",
      "description" : "SearchParameter for DiagnosticReport.imagingStudy",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-documentreference-attachment-size.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-documentreference-attachment-size"
      },
      "name" : "mii-sp-meta-documentreference-attachment-size",
      "description" : "Suchparameter für DocumentReference.content.attachment.size",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-documentreference-attachment-title.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-documentreference-attachment-title"
      },
      "name" : "mii-sp-meta-documentreference-attachment-title",
      "description" : "Suchparameter für DocumentReference.content.attachment.title",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-dokument-documentreference-attachment-creation.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-dokument-documentreference-attachment-creation"
      },
      "name" : "mii-sp-meta-dokument-documentreference-attachment-creation",
      "description" : "Suchparameter für DocumentReference.content.attachment.creation",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-dokument-documentreference-doc-status.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-dokument-documentreference-doc-status"
      },
      "name" : "mii-sp-meta-dokument-documentreference-doc-status",
      "description" : "Suchparameter für DocumentReference.docStatus",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-dokument-documentreference-nlp-processing-status.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-dokument-documentreference-nlp-processing-status"
      },
      "name" : "mii-sp-meta-dokument-documentreference-nlp-processing-status",
      "description" : "Suchparameter für DocumentReference.extension[nlp-processing-status].valueCodeableConcept",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-encounter-aufnahmegrund-drittestelle.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-encounter-aufnahmegrund-drittestelle"
      },
      "name" : "mii-sp-meta-encounter-aufnahmegrund-drittestelle",
      "description" : "Suchparameter für Encounter.extension:Aufnahmegrund.extension:DritteStelle",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-encounter-aufnahmegrund-ersteundzweitestelle.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-encounter-aufnahmegrund-ersteundzweitestelle"
      },
      "name" : "mii-sp-meta-encounter-aufnahmegrund-ersteundzweitestelle",
      "description" : "Suchparameter für Encounter.extension:Aufnahmegrund.extension:ErsteUndZweiteStelle",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-encounter-aufnahmegrund-viertestelle.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-encounter-aufnahmegrund-viertestelle"
      },
      "name" : "mii-sp-meta-encounter-aufnahmegrund-viertestelle",
      "description" : "Suchparameter für Encounter.extension:Aufnahmegrund.extension:VierteStelle",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-encounter-diagnosis-use.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-encounter-diagnosis-use"
      },
      "name" : "mii-sp-meta-encounter-diagnosis-use",
      "description" : "Suchparameter für Encounter.diagnosis.use",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-encounter-entlassungsgrund-drittestelle.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-encounter-entlassungsgrund-drittestelle"
      },
      "name" : "mii-sp-meta-encounter-entlassungsgrund-drittestelle",
      "description" : "Suchparameter für Encounter.hospitalization.dischargeDisposition.extension:Entlassungsgrund.extension:DritteStelle",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-encounter-entlassungsgrund-ersteundzweitestelle.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-encounter-entlassungsgrund-ersteundzweitestelle"
      },
      "name" : "mii-sp-meta-encounter-entlassungsgrund-ersteundzweitestelle",
      "description" : "Suchparameter für Encounter.hospitalization.dischargeDisposition.extension:Entlassungsgrund.extension:ErsteUndZweiteStelle",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-encounter-hospitalization-admitsource.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-encounter-hospitalization-admitsource"
      },
      "name" : "mii-sp-meta-encounter-hospitalization-admitsource",
      "description" : "Suchparameter für Encounter.hospitalization.admitSource",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-encounter-location-physical-type.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-encounter-location-physical-type"
      },
      "name" : "mii-sp-meta-encounter-location-physical-type",
      "description" : "Suchparameter für Encounter.location.physicalType",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-encounter-servicetype.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-encounter-servicetype"
      },
      "name" : "mii-sp-meta-encounter-servicetype",
      "description" : "Suchparameter für Encounter.serviceType",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-evidencevariable-characteristic-description.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-evidencevariable-characteristic-description"
      },
      "name" : "mii-sp-meta-evidencevariable-characteristic-description",
      "description" : "Suchparameter für EvidenceVariable.characteristic.description",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-familymemberhistory-reasoncode.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-familymemberhistory-reasoncode"
      },
      "name" : "mii-sp-meta-familymemberhistory-reasoncode",
      "description" : "Suchparameter für FamilyMemberHistory.reasonCode",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-familymemberhistory-reasonreference.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-familymemberhistory-reasonreference"
      },
      "name" : "mii-sp-meta-familymemberhistory-reasonreference",
      "description" : "Suchparameter für FamilyMemberHistory.reasonReference",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-bildgebungsgrund.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-bildgebungsgrund"
      },
      "name" : "mii-sp-meta-imaging-study-bildgebungsgrund",
      "description" : "Suchparameter für ImagingStudy.Extension.Bildgebungsgrund",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-bodyheight.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-bodyheight"
      },
      "name" : "mii-sp-meta-imaging-study-bodyheight",
      "description" : "Suchparameter für ImagingStudy.Extension.Bodyheight",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-bodyweight.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-bodyweight"
      },
      "name" : "mii-sp-meta-imaging-study-bodyweight",
      "description" : "Suchparameter für ImagingStudy.Extension.Bodyweight",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-instance-burned-in-annotation.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-instance-burned-in-annotation"
      },
      "name" : "mii-sp-meta-imaging-study-instance-burned-in-annotation",
      "description" : "Suchparameter für ImagingStudy.series.instance.extension.burnedInAnnotation",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-instance-image-type.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-instance-image-type"
      },
      "name" : "mii-sp-meta-imaging-study-instance-image-type",
      "description" : "Suchparameter für ImagingStudy.series.instance.extension.imageType",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-instance-number.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-instance-number"
      },
      "name" : "mii-sp-meta-imaging-study-instance-number",
      "description" : "Suchparameter für ImagingStudy.series.instance.number",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-instance-pixel-x.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-instance-pixel-x"
      },
      "name" : "mii-sp-meta-imaging-study-instance-pixel-x",
      "description" : "Suchparameter für ImagingStudy.series.instance.extension.pixelSpacingX",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-instance-pixel-y.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-instance-pixel-y"
      },
      "name" : "mii-sp-meta-imaging-study-instance-pixel-y",
      "description" : "Suchparameter für ImagingStudy.series.instance.extension.pixelSpacingY",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-instance-slice-thickness.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-instance-slice-thickness"
      },
      "name" : "mii-sp-meta-imaging-study-instance-slice-thickness",
      "description" : "Suchparameter für ImagingStudy.series.instance.extension.sliceThickness",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-modality.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-modality"
      },
      "name" : "mii-sp-meta-imaging-study-modality",
      "description" : "Suchparameter für ImagingStudy.modality",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-modality-body-site.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-modality-body-site"
      },
      "name" : "mii-sp-meta-imaging-study-modality-body-site",
      "description" : "Suchparameter für ImagingStudy.series.modality and ImagingStudy.series.bodySite",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-number-instances.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-number-instances"
      },
      "name" : "mii-sp-meta-imaging-study-number-instances",
      "description" : "Suchparameter für ImagingStudy.numberOfSeries",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-number-series.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-number-series"
      },
      "name" : "mii-sp-meta-imaging-study-number-series",
      "description" : "Suchparameter für ImagingStudy.numberOfSeries",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-procedure-reference.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-procedure-reference"
      },
      "name" : "mii-sp-meta-imaging-study-procedure-reference",
      "description" : "Suchparameter für ImagingStudy.procedureReference",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-series-contrast-bolus.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-series-contrast-bolus"
      },
      "name" : "mii-sp-meta-imaging-study-series-contrast-bolus",
      "description" : "Suchparameter für ImagingStudy.series.extension.contrastBolus",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-series-contrast-bolus-details.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-series-contrast-bolus-details"
      },
      "name" : "mii-sp-meta-imaging-study-series-contrast-bolus-details",
      "description" : "Suchparameter für ImagingStudy.series.extension.contrastBolusDetails",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-series-convolutional-kernel.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-series-convolutional-kernel"
      },
      "name" : "mii-sp-meta-imaging-study-series-convolutional-kernel",
      "description" : "Suchparameter für ImagingStudy.series.extension.convolutionalKernel",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-series-ctdi-volume.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-series-ctdi-volume"
      },
      "name" : "mii-sp-meta-imaging-study-series-ctdi-volume",
      "description" : "Suchparameter für ImagingStudy.series.extension.CTDIvolume",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-series-echo-time.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-series-echo-time"
      },
      "name" : "mii-sp-meta-imaging-study-series-echo-time",
      "description" : "Suchparameter für ImagingStudy.series.extension.echoTime",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-series-exposure.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-series-exposure"
      },
      "name" : "mii-sp-meta-imaging-study-series-exposure",
      "description" : "Suchparameter für ImagingStudy.series.extension.exposure",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-series-exposure-time.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-series-exposure-time"
      },
      "name" : "mii-sp-meta-imaging-study-series-exposure-time",
      "description" : "Suchparameter für ImagingStudy.series.extension.exposureTime",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-series-flip-angle.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-series-flip-angle"
      },
      "name" : "mii-sp-meta-imaging-study-series-flip-angle",
      "description" : "Suchparameter für ImagingStudy.series.extension.flipAngle",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-series-inversion-time.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-series-inversion-time"
      },
      "name" : "mii-sp-meta-imaging-study-series-inversion-time",
      "description" : "Suchparameter für ImagingStudy.series.extension.inversionTime",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-series-kvp.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-series-kvp"
      },
      "name" : "mii-sp-meta-imaging-study-series-kvp",
      "description" : "Suchparameter für ImagingStudy.series.extension.kvp",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-series-laterality.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-series-laterality"
      },
      "name" : "mii-sp-meta-imaging-study-series-laterality",
      "description" : "Suchparameter für ImagingStudy.series.laterality",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-series-magnetic-field-strength.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-series-magnetic-field-strength"
      },
      "name" : "mii-sp-meta-imaging-study-series-magnetic-field-strength",
      "description" : "Suchparameter für ImagingStudy.series.extension.magneticFieldStrength",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-series-number.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-series-number"
      },
      "name" : "mii-sp-meta-imaging-study-series-number",
      "description" : "Suchparameter für ImagingStudy.series.number",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-series-pulse-frequency.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-series-pulse-frequency"
      },
      "name" : "mii-sp-meta-imaging-study-series-pulse-frequency",
      "description" : "Suchparameter für ImagingStudy.series.extension.pulseRepetitionFrequency",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-series-radionuclide.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-series-radionuclide"
      },
      "name" : "mii-sp-meta-imaging-study-series-radionuclide",
      "description" : "Suchparameter für ImagingStudy.series.extension.radionuclide",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-series-radionuclide-half-life.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-series-radionuclide-half-life"
      },
      "name" : "mii-sp-meta-imaging-study-series-radionuclide-half-life",
      "description" : "Suchparameter für ImagingStudy.series.extension.radionuclideHalfLife",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-series-radionuclide-total-dose.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-series-radionuclide-total-dose"
      },
      "name" : "mii-sp-meta-imaging-study-series-radionuclide-total-dose",
      "description" : "Suchparameter für ImagingStudy.series.extension.radionuclideTotalDose",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-series-radiopharmaceutical.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-series-radiopharmaceutical"
      },
      "name" : "mii-sp-meta-imaging-study-series-radiopharmaceutical",
      "description" : "Suchparameter für ImagingStudy.series.extension.radiopharmaceutical",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-series-repetition-time.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-series-repetition-time"
      },
      "name" : "mii-sp-meta-imaging-study-series-repetition-time",
      "description" : "Suchparameter für ImagingStudy.series.extension.repetitionTime",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-series-scanning-sequence.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-series-scanning-sequence"
      },
      "name" : "mii-sp-meta-imaging-study-series-scanning-sequence",
      "description" : "Suchparameter für ImagingStudy.series.extension.scanningSequence",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-series-scanning-sequence-variant.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-series-scanning-sequence-variant"
      },
      "name" : "mii-sp-meta-imaging-study-series-scanning-sequence-variant",
      "description" : "Suchparameter für ImagingStudy.series.extension.scanningSequenceVariant",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-series-series-type.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-series-series-type"
      },
      "name" : "mii-sp-meta-imaging-study-series-series-type",
      "description" : "ImagingStudy.series.extension.seriesType",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-series-slice-thickness.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-series-slice-thickness"
      },
      "name" : "mii-sp-meta-imaging-study-series-slice-thickness",
      "description" : "Suchparameter für ImagingStudy.series.extension.sliceThickness",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-series-started.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-series-started"
      },
      "name" : "mii-sp-meta-imaging-study-series-started",
      "description" : "Suchparameter für ImagingStudy.series.started",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-series-tracer-exposure-time.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-series-tracer-exposure-time"
      },
      "name" : "mii-sp-meta-imaging-study-series-tracer-exposure-time",
      "description" : "Suchparameter für ImagingStudy.series.tracerExposureTime",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-series-transducer-frequency.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-series-transducer-frequency"
      },
      "name" : "mii-sp-meta-imaging-study-series-transducer-frequency",
      "description" : "Suchparameter für ImagingStudy.series.extension.transducerFrequency",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-series-transducer-type.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-series-transducer-type"
      },
      "name" : "mii-sp-meta-imaging-study-series-transducer-type",
      "description" : "ImagingStudy.series.extension.transducerType",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-series-ultrasound-color.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-series-ultrasound-color"
      },
      "name" : "mii-sp-meta-imaging-study-series-ultrasound-color",
      "description" : "ImagingStudy.series.extension.ultrasoundColor",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-series-units.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-series-units"
      },
      "name" : "mii-sp-meta-imaging-study-series-units",
      "description" : "Suchparameter für ImagingStudy.series.extension.units",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-series-view-position.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-series-view-position"
      },
      "name" : "mii-sp-meta-imaging-study-series-view-position",
      "description" : "Suchparameter für ImagingStudy.series.extension.viewPosition",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-imaging-study-series-xray-tube-current.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-imaging-study-series-xray-tube-current"
      },
      "name" : "mii-sp-meta-imaging-study-series-xray-tube-current",
      "description" : "Suchparameter für ImagingStudy.series.extension.xRayTubeCurrent",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-library-quellregister.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-library-quellregister"
      },
      "name" : "mii-sp-meta-library-quellregister",
      "description" : "Suchparameter für Library.extension:QuellRegister",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-library-relatedartifact-url.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-library-relatedartifact-url"
      },
      "name" : "mii-sp-meta-library-relatedartifact-url",
      "description" : "Suchparameter für Library.relatedArtifact.document.url",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-media-partof.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-media-partof"
      },
      "name" : "mii-sp-meta-media-partof",
      "description" : "SearchParameter for Media.partOf",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-medication-dosage-dosequantity.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-medication-dosage-dosequantity"
      },
      "name" : "mii-sp-meta-medication-dosage-dosequantity",
      "description" : "Suchparameter für MedicationStatement.dosage.doseAndRate.doseQuantity | MedicationRequest.dosageInstruction.doseAndRate.doseQuantity | MedicationAdministration.dosage.dose",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-medication-dosage-doserange.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-medication-dosage-doserange"
      },
      "name" : "mii-sp-meta-medication-dosage-doserange",
      "description" : "Suchparameter für MedicationStatement.dosage.doseAndRate.doseRange | MedicationRequest.dosageInstruction.doseAndRate.doseRange",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-medication-dosage-doserange-high.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-medication-dosage-doserange-high"
      },
      "name" : "mii-sp-meta-medication-dosage-doserange-high",
      "description" : "Suchparameter für MedicationStatement.dosage.doseAndRate.doseRange.high | MedicationRequest.dosageInstruction.doseAndRate.doseRange.high",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-medication-dosage-doserange-low.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-medication-dosage-doserange-low"
      },
      "name" : "mii-sp-meta-medication-dosage-doserange-low",
      "description" : "Suchparameter für MedicationStatement.dosage.doseAndRate.doseRange.low | MedicationRequest.dosageInstruction.doseAndRate.doseRange.low",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-medication-dosage-ratequantity.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-medication-dosage-ratequantity"
      },
      "name" : "mii-sp-meta-medication-dosage-ratequantity",
      "description" : "Suchparameter für MedicationStatement.dosage.doseAndRate.rateQuantity | MedicationAdministration.dosage.rateQuantity | MedicationRequest.dosageInstruction.doseAndRate.rateQuantity",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-medication-dosage-raterange.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-medication-dosage-raterange"
      },
      "name" : "mii-sp-meta-medication-dosage-raterange",
      "description" : "Suchparameter für MedicationStatement.dosage.doseAndRate.rateRange | MedicationRequest.dosageInstruction.doseAndRate.rateRange",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-medication-dosage-raterange-high.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-medication-dosage-raterange-high"
      },
      "name" : "mii-sp-meta-medication-dosage-raterange-high",
      "description" : "Suchparameter für MedicationStatement.dosage.doseAndRate.rateRange.high | MedicationRequest.dosageInstruction.doseAndRate.rateRange.high",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-medication-dosage-raterange-low.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-medication-dosage-raterange-low"
      },
      "name" : "mii-sp-meta-medication-dosage-raterange-low",
      "description" : "Suchparameter für MedicationStatement.dosage.doseAndRate.rateRange.low | MedicationRequest.dosageInstruction.doseAndRate.rateRange.low",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-medication-dosage-rateratio.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-medication-dosage-rateratio"
      },
      "name" : "mii-sp-meta-medication-dosage-rateratio",
      "description" : "MedicationStatement.dosage.doseAndRate.rate.ofType(Ratio) | MedicationAdministration.dosage.rate.ofType(Ratio) | MedicationRequest.dosageInstruction.doseAndRate.rate.ofType(Ratio)",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-medication-dosage-rateratio-denominator.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-medication-dosage-rateratio-denominator"
      },
      "name" : "mii-sp-meta-medication-dosage-rateratio-denominator",
      "description" : "Suchparameter für MedicationStatement.dosage.doseAndRate.rateRatio.denominator | MedicationAdministration.dosage.rate.ofType(Ratio).denominator | MedicationRequest.dosageInstruction.doseAndRate.rate.ofType(Ratio).denominator",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-medication-dosage-rateratio-numerator.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-medication-dosage-rateratio-numerator"
      },
      "name" : "mii-sp-meta-medication-dosage-rateratio-numerator",
      "description" : "Suchparameter für MedicationStatement.dosage.doseAndRate.rateRatio.numerator | MedicationAdministration.dosage.rate.ofType(Ratio).numerator | MedicationRequest.dosageInstruction.doseAndRate.rate.ofType(Ratio).numerator",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-medication-dosage-route.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-medication-dosage-route"
      },
      "name" : "mii-sp-meta-medication-dosage-route",
      "description" : "Suchparameter für (MedicationAdministration|MedicationStatement).dosage.route | MedicationRequest.dosageInstruction.route",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-medication-dosage-site.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-medication-dosage-site"
      },
      "name" : "mii-sp-meta-medication-dosage-site",
      "description" : "Suchparameter für (MedicationAdministration|MedicationStatement).dosage.site | MedicationRequest.dosageInstruction.site",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-medication-ingredient-strength.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-medication-ingredient-strength"
      },
      "name" : "mii-sp-meta-medication-ingredient-strength",
      "description" : "Suchparameter für Medication.ingredient.strength",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-medication-ingredient-strength-denominator.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-medication-ingredient-strength-denominator"
      },
      "name" : "mii-sp-meta-medication-ingredient-strength-denominator",
      "description" : "Suchparameter für Medication.ingredient.strength.denominator",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-medication-ingredient-strength-numerator.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-medication-ingredient-strength-numerator"
      },
      "name" : "mii-sp-meta-medication-ingredient-strength-numerator",
      "description" : "Suchparameter für Medication.ingredient.strength.numerator",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-medication-list-mode.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-medication-list-mode"
      },
      "name" : "mii-sp-meta-medication-list-mode",
      "description" : "Suchparameter für List.mode",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-medication-partof.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-medication-partof"
      },
      "name" : "mii-sp-meta-medication-partof",
      "description" : "Suchparameter für MedicationAdministration.partOf",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-medication-reasonreference.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-medication-reasonreference"
      },
      "name" : "mii-sp-meta-medication-reasonreference",
      "description" : "Suchparameter für (MedicationAdministration|MedicationStatement).reasonReference",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-observation-body-structure.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-observation-body-structure"
      },
      "name" : "mii-sp-meta-observation-body-structure",
      "description" : "Suchparameter für Observation.bodyStructure",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-observation-bodysite.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-observation-bodysite"
      },
      "name" : "mii-sp-meta-observation-bodysite",
      "description" : "SearchParameter for Observation.bodySite",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-observation-component-interpretation.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-observation-component-interpretation"
      },
      "name" : "mii-sp-meta-observation-component-interpretation",
      "description" : "Suchparameter für Observation.component.interpretation",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-observation-encounter.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-observation-encounter"
      },
      "name" : "mii-sp-meta-observation-encounter",
      "description" : "SearchParameter for Observation.encounter",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-observation-focus.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-observation-focus"
      },
      "name" : "mii-sp-meta-observation-focus",
      "description" : "SearchParameter for Observation.focus",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-observation-hasmember.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-observation-hasmember"
      },
      "name" : "mii-sp-meta-observation-hasmember",
      "description" : "SearchParameter for Observation.hasMember",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-observation-interpretation.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-observation-interpretation"
      },
      "name" : "mii-sp-meta-observation-interpretation",
      "description" : "Suchparameter für Observation.interpretation",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-observation-issued.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-observation-issued"
      },
      "name" : "mii-sp-meta-observation-issued",
      "description" : "Suchparameter für Observation.issued",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-observation-referencerange.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-observation-referencerange"
      },
      "name" : "mii-sp-meta-observation-referencerange",
      "description" : "Suchparameter für Observation.referenceRange",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-observation-referencerange-high.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-observation-referencerange-high"
      },
      "name" : "mii-sp-meta-observation-referencerange-high",
      "description" : "Suchparameter für Observation.referenceRange.high",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-observation-referencerange-low.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-observation-referencerange-low"
      },
      "name" : "mii-sp-meta-observation-referencerange-low",
      "description" : "Suchparameter für Observation.referenceRange.low",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-observation-series-uid.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-observation-series-uid"
      },
      "name" : "mii-sp-meta-observation-series-uid",
      "description" : "Suchparameter für Observation.extension.seriesUID",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-observation-sop-instance-uid.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-observation-sop-instance-uid"
      },
      "name" : "mii-sp-meta-observation-sop-instance-uid",
      "description" : "Suchparameter für Observation.sopInstanceUID",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-observation-value-ratio.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-observation-value-ratio"
      },
      "name" : "mii-sp-meta-observation-value-ratio",
      "description" : "SearchParameter for Observation.valueRatio",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-observation-value-ratio-denominator.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-observation-value-ratio-denominator"
      },
      "name" : "mii-sp-meta-observation-value-ratio-denominator",
      "description" : "SearchParameter for Observation.valueRatio.denominator",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-observation-value-ratio-numerator.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-observation-value-ratio-numerator"
      },
      "name" : "mii-sp-meta-observation-value-ratio-numerator",
      "description" : "SearchParameter for Observation.valueRatio.numerator",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-patient-adresszusatz.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-patient-adresszusatz"
      },
      "name" : "mii-sp-meta-patient-adresszusatz",
      "description" : "Suchparameter für Patient.address.line.extension:Adresszusatz",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-patient-assignerpid.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-patient-assignerpid"
      },
      "name" : "mii-sp-meta-patient-assignerpid",
      "description" : "Suchparameter für Patient.identifier.assigner.identifier",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-patient-gemeindeschluessel.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-patient-gemeindeschluessel"
      },
      "name" : "mii-sp-meta-patient-gemeindeschluessel",
      "description" : "Suchparameter für Patient.address.city.extension:gemeindeschluessel",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-patient-hausnummer.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-patient-hausnummer"
      },
      "name" : "mii-sp-meta-patient-hausnummer",
      "description" : "Suchparameter für Patient.address.line.extension:Hausnummer",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-patient-otheramtlich.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-patient-otheramtlich"
      },
      "name" : "mii-sp-meta-patient-otheramtlich",
      "description" : "Suchparameter für Patient.gender.extension:other-amtlich",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-patient-postfach.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-patient-postfach"
      },
      "name" : "mii-sp-meta-patient-postfach",
      "description" : "Suchparameter für Patient.address.line.extension:Postfach",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-patient-prefix.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-patient-prefix"
      },
      "name" : "mii-sp-meta-patient-prefix",
      "description" : "Suchparameter für Patient.name.prefix",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-patient-prefixqualifier.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-patient-prefixqualifier"
      },
      "name" : "mii-sp-meta-patient-prefixqualifier",
      "description" : "Suchparameter für Patient.name.prefix.extension:prefix-qualifier",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-patient-stadtteil.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-patient-stadtteil"
      },
      "name" : "mii-sp-meta-patient-stadtteil",
      "description" : "Suchparameter für Patient.address.extension:Stadtteil",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-patient-strasse.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-patient-strasse"
      },
      "name" : "mii-sp-meta-patient-strasse",
      "description" : "Suchparameter für Patient.address.line.extension:Strasse",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-procedure-bodysite.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-procedure-bodysite"
      },
      "name" : "mii-sp-meta-procedure-bodysite",
      "description" : "Suchparameter für Procedure.bodySite",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-procedure-complication.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-procedure-complication"
      },
      "name" : "mii-sp-meta-procedure-complication",
      "description" : "SearchParameter for Procedure.complication",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-procedure-dokumentationsdatum.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-procedure-dokumentationsdatum"
      },
      "name" : "mii-sp-meta-procedure-dokumentationsdatum",
      "description" : "Suchparameter für Procedure.extension:Dokumentationsdatum",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-procedure-durchfuehrungsabsicht.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-procedure-durchfuehrungsabsicht"
      },
      "name" : "mii-sp-meta-procedure-durchfuehrungsabsicht",
      "description" : "Suchparameter für Procedure.extension:Durchfuehrungsabsicht",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-procedure-ops-seitenlokalisation.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-procedure-ops-seitenlokalisation"
      },
      "name" : "mii-sp-meta-procedure-ops-seitenlokalisation",
      "description" : "Suchparameter für Procedure.code.coding:ops.extension:Seitenlokalisation",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-procedure-outcome.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-procedure-outcome"
      },
      "name" : "mii-sp-meta-procedure-outcome",
      "description" : "SearchParameter for Procedure.outcome",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-procedure-recorder.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-procedure-recorder"
      },
      "name" : "mii-sp-meta-procedure-recorder",
      "description" : "Suchparameter für Procedure.recorder",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-read-proc-report.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-read-proc-report"
      },
      "name" : "mii-sp-meta-read-proc-report",
      "description" : "Suchparameter für ReadProcedure.report",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-reason-reference.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-reason-reference"
      },
      "name" : "mii-sp-meta-reason-reference",
      "description" : "Suchparameter für ImagingStudy.reasonReference",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-researchstudy-akronym.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-researchstudy-akronym"
      },
      "name" : "mii-sp-meta-researchstudy-akronym",
      "description" : "Suchparameter für ResearchStudy.extension:Akronym",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-researchstudy-arm-name.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-researchstudy-arm-name"
      },
      "name" : "mii-sp-meta-researchstudy-arm-name",
      "description" : "Suchparameter für ResearchStudy.arm.name",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-researchstudy-finanzierung.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-researchstudy-finanzierung"
      },
      "name" : "mii-sp-meta-researchstudy-finanzierung",
      "description" : "Suchparameter für ResearchStudy.extension:Finanzierung",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-researchstudy-label.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-researchstudy-label"
      },
      "name" : "mii-sp-meta-researchstudy-label",
      "description" : "Suchparameter für ResearchStudy.extension:label",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-researchstudy-rekrutierungsstand.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-researchstudy-rekrutierungsstand"
      },
      "name" : "mii-sp-meta-researchstudy-rekrutierungsstand",
      "description" : "Suchparameter für ResearchStudy.extension:Rekrutierung.extension:rekrutierungsstand",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-researchstudy-rekrutierungsstand-datum.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-researchstudy-rekrutierungsstand-datum"
      },
      "name" : "mii-sp-meta-researchstudy-rekrutierungsstand-datum",
      "description" : "Suchparameter für ResearchStudy.extension:Rekrutierung.extension:rekrutierungsstand-datum",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-researchstudy-rekrutierungsstand-genauigkeit.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-researchstudy-rekrutierungsstand-genauigkeit"
      },
      "name" : "mii-sp-meta-researchstudy-rekrutierungsstand-genauigkeit",
      "description" : "Suchparameter für ResearchStudy.extension:Rekrutierung.extension:rekrutierungsstand-genauigkeit",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-researchstudy-rekrutierungsstart.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-researchstudy-rekrutierungsstart"
      },
      "name" : "mii-sp-meta-researchstudy-rekrutierungsstart",
      "description" : "Suchparameter für ResearchStudy.extension:Rekrutierung.extension:rekrutierungsstart",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-researchstudy-rekrutierungsziel.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-researchstudy-rekrutierungsziel"
      },
      "name" : "mii-sp-meta-researchstudy-rekrutierungsziel",
      "description" : "Suchparameter für ResearchStudy.extension:Rekrutierung.extension:rekrutierungsziel",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-researchstudy-studienregister.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-researchstudy-studienregister"
      },
      "name" : "mii-sp-meta-researchstudy-studienregister",
      "description" : "Suchparameter für ResearchStudy.extension:Studienregister",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-researchsubject-consent.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-researchsubject-consent"
      },
      "name" : "mii-sp-meta-researchsubject-consent",
      "description" : "Suchparameter für ResearchSubject.consent",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-servicerequest-reasoncode.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-servicerequest-reasoncode"
      },
      "name" : "mii-sp-meta-servicerequest-reasoncode",
      "description" : "Suchparameter für ServiceRequest.reasonCode",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-servicerequest-reasonreference.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-servicerequest-reasonreference"
      },
      "name" : "mii-sp-meta-servicerequest-reasonreference",
      "description" : "Suchparameter für ServiceRequest.reasonReference",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-servicerequest-supportinginfo.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-servicerequest-supportinginfo"
      },
      "name" : "mii-sp-meta-servicerequest-supportinginfo",
      "description" : "SearchParameter for ServiceRequest.supportingInfo",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-specimen-collection-body-site.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-specimen-collection-body-site"
      },
      "name" : "mii-sp-meta-specimen-collection-body-site",
      "description" : "SearchParameter for Specimen.collection.bodySite",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-specimen-collection-method.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-specimen-collection-method"
      },
      "name" : "mii-sp-meta-specimen-collection-method",
      "description" : "SearchParameter for Specimen.collection.method",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-specimen-container-additive.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-specimen-container-additive"
      },
      "name" : "mii-sp-meta-specimen-container-additive",
      "description" : "SearchParameter for Specimen.container.additive",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-specimen-diagnose.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-specimen-diagnose"
      },
      "name" : "mii-sp-meta-specimen-diagnose",
      "description" : "Suchparameter für die Extension Diagnose am Profil Bioprobe",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-specimen-processing-additive.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-specimen-processing-additive"
      },
      "name" : "mii-sp-meta-specimen-processing-additive",
      "description" : "SearchParameter for Specimen.processing.additive",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-specimen-processing-date.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-specimen-processing-date"
      },
      "name" : "mii-sp-meta-specimen-processing-date",
      "description" : "SearchParameter for Specimen.processing.time",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-specimen-processing-procedure.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-specimen-processing-procedure"
      },
      "name" : "mii-sp-meta-specimen-processing-procedure",
      "description" : "SearchParameter for Specimen.processing.procedure",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-specimen-request.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-specimen-request"
      },
      "name" : "mii-sp-meta-specimen-request",
      "description" : "SearchParameter for Specimen.request",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-supporting-info.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-supporting-info"
      },
      "name" : "mii-sp-meta-supporting-info",
      "description" : "Suchparameter für CarePlan.supportingInfo | DiagnosticReport.extension.supportingInfo",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-task-for.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-task-for"
      },
      "name" : "mii-sp-meta-task-for",
      "description" : "Suchparameter für Task.for",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-task-reasoncode.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-task-reasoncode"
      },
      "name" : "mii-sp-meta-task-reasoncode",
      "description" : "Suchparameter für Task.reasonCode",
      "exampleBoolean" : false
    },
    {
      "extension" : [{
        "url" : "http://hl7.org/fhir/tools/StructureDefinition/resource-information",
        "valueString" : "SearchParameter"
      },
      {
        "url" : "http://hl7.org/fhir/StructureDefinition/implementationguide-page",
        "valueUri" : "SearchParameter-mii-sp-meta-task-reasonreference.html"
      },
      {
        "url" : "http://hl7.org/fhir/5.0/StructureDefinition/extension-ImplementationGuide.definition.resource.profile",
        "valueCanonical" : "https://www.medizininformatik-initiative.de/fhir/modul-meta/StructureDefinition/mii-pr-meta-searchparameter"
      }],
      "reference" : {
        "reference" : "SearchParameter/mii-sp-meta-task-reasonreference"
      },
      "name" : "mii-sp-meta-task-reasonreference",
      "description" : "Suchparameter für Task.reasonReference",
      "exampleBoolean" : false
    }],
    "page" : {
      "nameUrl" : "toc.html",
      "title" : "Table of Contents",
      "_title" : {
        "extension" : [{
          "extension" : [{
            "url" : "lang",
            "valueCode" : "de"
          },
          {
            "url" : "content",
            "valueString" : "Inhaltsverzeichnis"
          }],
          "url" : "http://hl7.org/fhir/StructureDefinition/translation"
        }]
      },
      "generation" : "html",
      "page" : [{
        "nameUrl" : "index.html",
        "title" : "Home",
        "_title" : {
          "extension" : [{
            "extension" : [{
              "url" : "lang",
              "valueCode" : "de"
            },
            {
              "url" : "content",
              "valueString" : "Startseite"
            }],
            "url" : "http://hl7.org/fhir/StructureDefinition/translation"
          }]
        },
        "generation" : "markdown"
      },
      {
        "nameUrl" : "guidance.html",
        "title" : "Guidance",
        "_title" : {
          "extension" : [{
            "extension" : [{
              "url" : "lang",
              "valueCode" : "de"
            },
            {
              "url" : "content",
              "valueString" : "Anleitung"
            }],
            "url" : "http://hl7.org/fhir/StructureDefinition/translation"
          }]
        },
        "generation" : "markdown",
        "page" : [{
          "nameUrl" : "implementer-guidance.html",
          "title" : "Guidance for Implementers",
          "_title" : {
            "extension" : [{
              "extension" : [{
                "url" : "lang",
                "valueCode" : "de"
              },
              {
                "url" : "content",
                "valueString" : "Anleitung für Implementierende"
              }],
              "url" : "http://hl7.org/fhir/StructureDefinition/translation"
            }]
          },
          "generation" : "markdown"
        },
        {
          "nameUrl" : "conventions.html",
          "title" : "Module Conventions",
          "_title" : {
            "extension" : [{
              "extension" : [{
                "url" : "lang",
                "valueCode" : "de"
              },
              {
                "url" : "content",
                "valueString" : "Modulkonventionen"
              }],
              "url" : "http://hl7.org/fhir/StructureDefinition/translation"
            }]
          },
          "generation" : "markdown"
        },
        {
          "nameUrl" : "uml-diagrams.html",
          "title" : "UML Diagrams",
          "_title" : {
            "extension" : [{
              "extension" : [{
                "url" : "lang",
                "valueCode" : "de"
              },
              {
                "url" : "content",
                "valueString" : "UML-Diagramme"
              }],
              "url" : "http://hl7.org/fhir/StructureDefinition/translation"
            }]
          },
          "generation" : "markdown"
        }]
      },
      {
        "nameUrl" : "security-and-privacy.html",
        "title" : "Security and Privacy",
        "_title" : {
          "extension" : [{
            "extension" : [{
              "url" : "lang",
              "valueCode" : "de"
            },
            {
              "url" : "content",
              "valueString" : "Sicherheit und Datenschutz"
            }],
            "url" : "http://hl7.org/fhir/StructureDefinition/translation"
          }]
        },
        "generation" : "markdown"
      },
      {
        "nameUrl" : "profiles.html",
        "title" : "Profiles",
        "_title" : {
          "extension" : [{
            "extension" : [{
              "url" : "lang",
              "valueCode" : "de"
            },
            {
              "url" : "content",
              "valueString" : "Profile"
            }],
            "url" : "http://hl7.org/fhir/StructureDefinition/translation"
          }]
        },
        "generation" : "markdown"
      },
      {
        "nameUrl" : "extensions.html",
        "title" : "Extensions",
        "_title" : {
          "extension" : [{
            "extension" : [{
              "url" : "lang",
              "valueCode" : "de"
            },
            {
              "url" : "content",
              "valueString" : "Extensions"
            }],
            "url" : "http://hl7.org/fhir/StructureDefinition/translation"
          }]
        },
        "generation" : "markdown"
      },
      {
        "nameUrl" : "capability-statements.html",
        "title" : "Capability Statements",
        "_title" : {
          "extension" : [{
            "extension" : [{
              "url" : "lang",
              "valueCode" : "de"
            },
            {
              "url" : "content",
              "valueString" : "CapabilityStatements"
            }],
            "url" : "http://hl7.org/fhir/StructureDefinition/translation"
          }]
        },
        "generation" : "markdown"
      },
      {
        "nameUrl" : "search-parameters.html",
        "title" : "Search Parameters",
        "_title" : {
          "extension" : [{
            "extension" : [{
              "url" : "lang",
              "valueCode" : "de"
            },
            {
              "url" : "content",
              "valueString" : "Suchparameter"
            }],
            "url" : "http://hl7.org/fhir/StructureDefinition/translation"
          }]
        },
        "generation" : "markdown"
      },
      {
        "nameUrl" : "logical-models.html",
        "title" : "Logical Models",
        "_title" : {
          "extension" : [{
            "extension" : [{
              "url" : "lang",
              "valueCode" : "de"
            },
            {
              "url" : "content",
              "valueString" : "Logische Modelle"
            }],
            "url" : "http://hl7.org/fhir/StructureDefinition/translation"
          }]
        },
        "generation" : "markdown"
      },
      {
        "nameUrl" : "code-systems.html",
        "title" : "Code Systems",
        "_title" : {
          "extension" : [{
            "extension" : [{
              "url" : "lang",
              "valueCode" : "de"
            },
            {
              "url" : "content",
              "valueString" : "CodeSystems"
            }],
            "url" : "http://hl7.org/fhir/StructureDefinition/translation"
          }]
        },
        "generation" : "markdown"
      },
      {
        "nameUrl" : "examples.html",
        "title" : "Examples",
        "_title" : {
          "extension" : [{
            "extension" : [{
              "url" : "lang",
              "valueCode" : "de"
            },
            {
              "url" : "content",
              "valueString" : "Beispiele"
            }],
            "url" : "http://hl7.org/fhir/StructureDefinition/translation"
          }]
        },
        "generation" : "markdown"
      },
      {
        "nameUrl" : "downloads.html",
        "title" : "Downloads",
        "_title" : {
          "extension" : [{
            "extension" : [{
              "url" : "lang",
              "valueCode" : "de"
            },
            {
              "url" : "content",
              "valueString" : "Downloads"
            }],
            "url" : "http://hl7.org/fhir/StructureDefinition/translation"
          }]
        },
        "generation" : "markdown"
      },
      {
        "nameUrl" : "changes.html",
        "title" : "Changelog",
        "_title" : {
          "extension" : [{
            "extension" : [{
              "url" : "lang",
              "valueCode" : "de"
            },
            {
              "url" : "content",
              "valueString" : "Änderungshistorie"
            }],
            "url" : "http://hl7.org/fhir/StructureDefinition/translation"
          }]
        },
        "generation" : "markdown"
      },
      {
        "nameUrl" : "metadata.html",
        "title" : "Metadata Overview",
        "_title" : {
          "extension" : [{
            "extension" : [{
              "url" : "lang",
              "valueCode" : "de"
            },
            {
              "url" : "content",
              "valueString" : "Metadaten-Übersicht"
            }],
            "url" : "http://hl7.org/fhir/StructureDefinition/translation"
          }]
        },
        "generation" : "markdown"
      },
      {
        "nameUrl" : "version-history.html",
        "title" : "Versioning",
        "_title" : {
          "extension" : [{
            "extension" : [{
              "url" : "lang",
              "valueCode" : "de"
            },
            {
              "url" : "content",
              "valueString" : "Versionierung"
            }],
            "url" : "http://hl7.org/fhir/StructureDefinition/translation"
          }]
        },
        "generation" : "markdown"
      },
      {
        "nameUrl" : "ImplementationGuide-mii-ig-meta.html",
        "title" : "MII ImplementationGuide Resource",
        "_title" : {
          "extension" : [{
            "extension" : [{
              "url" : "lang",
              "valueCode" : "de"
            },
            {
              "url" : "content",
              "valueString" : "MII ImplementationGuide Ressource"
            }],
            "url" : "http://hl7.org/fhir/StructureDefinition/translation"
          }]
        },
        "generation" : "markdown"
      },
      {
        "nameUrl" : "translationinfo.html",
        "title" : "Translation Information",
        "_title" : {
          "extension" : [{
            "extension" : [{
              "url" : "lang",
              "valueCode" : "de"
            },
            {
              "url" : "content",
              "valueString" : "Hinweise zur Übersetzung"
            }],
            "url" : "http://hl7.org/fhir/StructureDefinition/translation"
          }]
        },
        "generation" : "markdown"
      }]
    },
    "parameter" : [{
      "code" : "path-resource",
      "value" : "input/predefined-resources"
    },
    {
      "code" : "path-pages",
      "value" : "input/intro-notes"
    },
    {
      "code" : "path-resource",
      "value" : "input/capabilities"
    },
    {
      "code" : "path-resource",
      "value" : "input/examples"
    },
    {
      "code" : "path-resource",
      "value" : "input/extensions"
    },
    {
      "code" : "path-resource",
      "value" : "input/models"
    },
    {
      "code" : "path-resource",
      "value" : "input/operations"
    },
    {
      "code" : "path-resource",
      "value" : "input/profiles"
    },
    {
      "code" : "path-resource",
      "value" : "input/resources"
    },
    {
      "code" : "path-resource",
      "value" : "input/vocabulary"
    },
    {
      "code" : "path-resource",
      "value" : "input/testing"
    },
    {
      "code" : "path-resource",
      "value" : "input/history"
    },
    {
      "code" : "path-resource",
      "value" : "fsh-generated/resources"
    },
    {
      "code" : "path-pages",
      "value" : "input/assets"
    },
    {
      "code" : "path-pages",
      "value" : "input/images"
    },
    {
      "code" : "path-tx-cache",
      "value" : "input-cache/txcache"
    }]
  }
}

```
