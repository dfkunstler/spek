## ADDED Requirements

### Requirement: Hovers name the spec a prefix belongs to
The system SHALL show, in the hover of a resolved or retired citation, the spec the identifier's prefix belongs to. That spec is the topic declaring the most identifiers with the same prefix, with a tie going to the lower topic by UTF-16 code unit. A prefix that no declared identifier carries SHALL show no name.

#### Scenario: Declared prefix
- **WHEN** `PRS-004` is declared in `document-parsing` and the reader hovers `[PRS-004]`
- **THEN** the hover shows `PRS · document-parsing` above the identifier and its title

#### Scenario: Retired identifier
- **WHEN** `PRS-001` is retired and other `PRS-` identifiers are declared in `document-parsing`
- **THEN** the retired hover shows `PRS · document-parsing`

#### Scenario: Prefix split across specs
- **WHEN** a prefix is declared in two specs, three times in one and once in the other
- **THEN** the hover names the spec with three

#### Scenario: Prefix nothing declares
- **WHEN** a retired identifier's prefix is carried by no declared identifier
- **THEN** the hover shows no prefix line
