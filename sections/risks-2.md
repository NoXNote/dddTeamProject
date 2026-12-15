### Project Risk Register (Continued)

| Risk ID | Risk / Threat | Likelihood | Impact | Rank | Strategy | Action / Contingency |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| R5 | VM deployment, browser access, or CI/CD/testing pipeline issues delay the splash page or live showcase | M | L | 8 | Mitigate (Impact) | Have a pre-tested local or backup build ready so the showcase can still run if the VM or deployment pipeline has issues at the time |
| R6 | Minor visual polish gaps or small UI rough edges remain close to a checkpoint | M | L | 8 | Acceptance | Leave minor visual or UI polish issues as they are before a checkpoint when fixing them takes more time than it is worth, and only make a quick fix if a core user flow is affected |
| R7 | Microgame pacing or campus navigation feels confusing or frustrating during playtesting | M | M | 5 | Mitigate (Likelihood) & Mitigate (Impact) | Run short playtests early in each sprint and add clear on-screen prompts or visual cues before checkpoints; if a mechanic still confuses players, simplify the rules or add a brief tutorial prompt |
| R8 | Merged branches or incomplete tests break the build ahead of an Alpha, Beta, or Live showcase | M | L | 8 | Mitigate (Likelihood) & Mitigate (Impact) | Use pull requests, code reviews, and basic automated or smoke tests before merging; keep a known-working tag or release ready to roll back to if a checkpoint build breaks |
