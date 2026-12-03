# Transitional architecture (Phase 7A)
The authoritative sources are src/shell.html and the ordered fragments in src/manifest.json. Run npm run build after editing; npm run build:check verifies the committed standalone output. No dependencies are needed for assembly. Do not edit java_tutor.html directly. The manifest preserves CSS cascade and classic script initialization order. CSS filenames describe contiguous sections, not exclusive responsibilities. Legacy logic is split into three contiguous fragments to preserve the original position of exam data. Do not load fragments independently as ES modules yet.

Data dependencies: question-factory -> predictions and practice -> exam-questions. Lessons supply learning and revision flashcards; samples supply visualisation and playground. execute supplies simulation and program assessment; same supplies answer comparison; record supplies progress. Navigation and exam lifecycle remain legacy logic until later phases. Storage keys javaLabRecords and javaLabTheme and root HTML path are unchanged.

Phase 7B extracts core logic; 7C extracts interfaces; 7D establishes permanent build and tooling; 7E verifies and documents. Existing browser acceptance remains pending.

## Phase 7B
Core files retain classic-script ordering. java-engine and assessment are independent; storage and storage-stats share the original records binding. The exam-engine retains UI coordination until Phase 7C. legacy-state holds navigation state; timer declarations remain adjacent to records initialization for minimal source changes. The standalone script differs only by splitting the original combined let declaration. No behavior changes intended. Pure assembly is exported from scripts/assembly.mjs; CLI remains scripts/assemble.mjs.

## Phase 7C
Classic script manifest now separates application, shared UI, ten module interfaces and controllers. Exam core owns session, deadline, grading and totals; controller owns scheduling and DOM coordination. Storage owns clearStoredRecords. Legacy fragments removed. Inline handlers retained.
