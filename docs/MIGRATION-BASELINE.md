# Phase 7A baseline
Commit ced579a552e070024b4c70eb9a249c0b02506e21; application blob 4642697963ddcc77bf131346013dc9e8be370262. Main observed before commit: 9cd958ca74c0a409d9c442e8d2f6c35d43b9c367. Generated HTML exact string equality with fetched baseline, CSS and JS exact reconstruction, syntax check and repeated in-memory assembly passed. Root HTML not modified in commit. Existing simulator suite executed against baseline and candidate in V8: 54 passed, 3 failed each; identical individual results. Node CLI and browser tests not executed in this environment. Known failures retained:
- Greatest sample tie (protected defect)
- Output case sensitivity (protected defect)
- Output line sensitivity (protected defect)
Storage malformed JSON structure concern remains. No educational or assessment changes. No release acceptance claim.
