/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: Metadata describing the shared Pedigree Host contract package.
 * PART 2 — FOR AI / DEVELOPERS: Compiled entry metadata exported by `@askkim/pedigree-host`.
 */

export const SHARED_HOST_EXPORTS = Object.freeze([
  'src/domain/models',
  'src/domain/inputSanitization',
  'src/components/DialogShell',
  'src/domain/alerts',
  'src/domain/carrierGenetics',
  'src/domain/geneticsEngine',
  'src/domain/imageOptimizationSpec',
  'src/domain/pedigreeCalculator',
  'src/utils/webFileActions',
] as const);

export interface HostPackageManifest {
  readonly packageName: string;
  readonly version: string;
  readonly sharedContracts: readonly string[];
  readonly sourceFileCount: number;
  readonly sourceFiles: readonly string[];
}

export const HOST_MANIFEST: HostPackageManifest = Object.freeze({
  packageName: '@askkim/pedigree-host',
  version: '0.1.0-alpha.12',
  sharedContracts: SHARED_HOST_EXPORTS,
  sourceFileCount: 70,
  sourceFiles: Object.freeze([
  "src/components/DialogShell.tsx",
  "src/domain/alerts.ts",
  "src/domain/animalConflicts.ts",
  "src/domain/animalConflicts/breedingLitter.ts",
  "src/domain/animalConflicts/concurrentEdit.ts",
  "src/domain/animalConflicts/earNumberTattooCollisions.ts",
  "src/domain/animalConflicts/workspaceAnalysisImport.ts",
  "src/domain/calendarImportSettings.ts",
  "src/domain/carrierGenetics.ts",
  "src/domain/customSpeciesFields.ts",
  "src/domain/dataHealthCheck.ts",
  "src/domain/dataHealthCheck/animalStructureIssues.ts",
  "src/domain/dataHealthCheck/recordIntegrityIssues.ts",
  "src/domain/dataHealthCheck/repair.ts",
  "src/domain/dataHealthCheck/report.ts",
  "src/domain/dataHealthCheck/shared.ts",
  "src/domain/carrierGenetics/carrierDisclosures.ts",
  "src/domain/carrierGenetics/coatClearances.ts",
  "src/domain/carrierGenetics/herdFilter.ts",
  "src/domain/carrierGenetics/lineage.ts",
  "src/domain/carrierGenetics/pairingRisk.ts",
  "src/domain/carrierGenetics/pedigreeSubjectGenetics.ts",
  "src/domain/carrierGenetics/shared.ts",
  "src/domain/genetics/alleleInference.ts",
  "src/domain/genetics/genotypeParsing.ts",
  "src/domain/genetics/speciesSpecs.ts",
  "src/domain/geneticsEngine.ts",
  "src/domain/imageOptimizationSpec.ts",
  "src/domain/inputSanitization.ts",
  "src/domain/models.ts",
  "src/domain/models/animalEditorGuards.ts",
  "src/domain/models/breedingDateRules.ts",
  "src/domain/models/breedingOutcomePatch.ts",
  "src/domain/models/clientRecords.ts",
  "src/domain/models/helpers.ts",
  "src/domain/models/helpers/animalStatusQueries.ts",
  "src/domain/models/helpers/carrierTraits.ts",
  "src/domain/models/helpers/clockAndIds.ts",
  "src/domain/models/helpers/dates.ts",
  "src/domain/models/helpers/displayText.ts",
  "src/domain/models/helpers/formDrafts.ts",
  "src/domain/models/helpers/sampleData.ts",
  "src/domain/models/helpers/schemaAndSnapshots.ts",
  "src/domain/models/helpers/smallHelpers.ts",
  "src/domain/models/helpers/species.ts",
  "src/domain/models/helpers/speciesRecordCounts.ts",
  "src/domain/models/helpers/statusEnums.ts",
  "src/domain/models/helpers/weights.ts",
  "src/domain/models/herdRecords.ts",
  "src/domain/models/ledgerAndModules.ts",
  "src/domain/models/primitives.ts",
  "src/domain/models/settingsAndSpecies.ts",
  "src/domain/models/speciesAgeBounds.ts",
  "src/domain/models/speciesPack.interface.ts",
  "src/domain/models/speciesPresets.ts",
  "src/domain/models/weightInput.ts",
  "src/domain/ownershipAttribution.ts",
  "src/domain/pedigreeCalculator.ts",
  "src/domain/printPageBox.ts",
  "src/domain/pedigreeCalculator/coiRisk.ts",
  "src/domain/pedigreeCalculator/cycleAndAncestorAnalysis.ts",
  "src/domain/pedigreeCalculator/pedigreeCompletenessAndHerdMap.ts",
  "src/domain/pedigreeCalculator/pedigreeSlotsAndSheet.ts",
  "src/domain/pedigreeCalculator/speciesCoiEvaluator.ts",
  "src/domain/speciesMemo.ts",
  "src/domain/themePalette.ts",
  "src/domain/weanSplitPlan.ts",
  "src/utils/es2018Shims.ts",
  "src/utils/webFileActions.ts",
  "src/utils/webFileActionsConfig.ts"
]),
});
