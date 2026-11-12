---
type: guide
title: OpenWiki Quickstart
description: A step-by-step guide to understanding and using OpenWiki, the knowledge graph and documentation system integrated with Total Recall.
tags: [openwiki, documentation, total recall]
verified:
  - by: openwiki/0.7.3
    at: 2026-11-10T02:31:45.228Z
sources:
  - id: openwiki-source-23775c3de52f3ab95a13cb8b
    resource: repo://README.md
generated: { by: "openwiki/0.7.3", at: "2026-11-10T02:31:45.228Z" }
---

# OpenWiki Quickstart

Welcome to OpenWiki! This guide will help you get started with using OpenWiki for documentation and knowledge management.

## Key Features

- **Knowledge Graph**: OpenWiki maintains a semantic knowledge graph of concepts and relationships
- **Documentation System**: Generates and manages documentation from source code annotations  
- **Total Recall Integration**: Tightly integrated with Total Recall's memory and task management system
- **Evidence-based Claims**: Documents contain verifiable claims backed by source code evidence

## Getting Started

### Accessing OpenWiki Documentation

1. OpenWiki pages are available in the `openwiki/` directory of repositories
2. Use `total-recall openwiki` CLI commands to search and access documentation:
   ```bash
   total-recall openwiki search "<topic>"
   total-recall openwiki read "<page>" 
   ```

### Writing Documentation  

1. Start with the README.md or other existing documentation files
2. Use Markdown syntax with OpenWiki annotations:
   ```markdown
   <!-- OPENWIKI:START -->
   ```
3. Add claims backed by evidence from source code:
   ```markdown
   The authentication system uses JWT tokens [repo://src/auth/index.ts#L42-L58]
   ```

### Maintaining Documentation

1. Run `total-recall openwiki refresh` to update generated pages
2. Verify documentation accuracy against source code changes
3. Check for stale or unresolved claims using `total-recall openwiki status`

## Next Steps

<!-- openwiki: broken internal link [../architecture/index.md] file "../architecture/index.md" does not exist. Fix the href or restore the target, then delete this comment. -->
- Read the [Architecture Guide](../architecture/index.md) for system overview  
<!-- openwiki: broken internal link [../style-guide.md] file "../style-guide.md" does not exist. Fix the href or restore the target, then delete this comment. -->
- Review [Writing Style Guidelines](../style-guide.md) for documentation best practices
<!-- openwiki: broken internal link [../advanced/index.md] file "../advanced/index.md" does not exist. Fix the href or restore the target, then delete this comment. -->
- Explore [Advanced Features](../advanced/index.md) for customization options

For more information, use `total-recall context "OpenWiki documentation task"` to get task-specific guidance.
