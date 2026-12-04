# Research

`claim-ledger.csv` lists every outside source the playbook may lean on, and what has actually been checked.

Status values, weakest to strongest:

| Status | Meaning | May appear in the playbook as |
| --- | --- | --- |
| lead | Mentioned in planning notes; nothing checked | Not at all |
| metadata verified | The work exists with this title, author and date | A reference to the work's topic, with no figures |
| abstract verified | The listed figures were read in the abstract | Those figures, attributed to the abstract |
| full text verified | The passage, method and sample were read in the paper | A stated finding, with its limits |
| disputed / rejected | A figure in the notes was not found, or the source does not support the claim | Not at all |
| original experiment | Produced by `experiments/`; has run records | A result, with the protocol version |

The column `numbers_not_yet_usable` lists figures from planning notes that must not be used until the row reaches the status that covers them.

Sources that name real reference companies are kept in `private/` and are referred to here only by description.
