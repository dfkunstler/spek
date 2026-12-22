# Design

**Derived, not declared.** Every identifier already records the topic whose heading declares it, so a prefix's spec is a fact of the index. A configured mapping would be a second place to say it and could disagree with the headings.

**Majority, then lowest topic.** An identifier relocated to another spec, or a delta over main, leaves a prefix declared in two topics. The topic holding most of the family is where it belongs; the tie-break is by code unit so the answer does not depend on index build order.

**Display only.** The name is a label; nothing navigates from it.
