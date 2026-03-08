# Task: Scale-Adaptive Depth Check

## Overview
This task is executed at the START of any workflow to determine the testing depth. It checks the system config for the default scale and optionally asks the user to override.

## When to Run
- At the beginning of every workflow execution
- When an agent is first activated
- When Nexus routes to an agent

## Execution Steps

### Step 1: Check Default Scale
Read `_sdet/config/sdet-config.yaml` and get the `defaults.scale` value.
- If set to `quick`, `standard`, or `enterprise` → use as default

### Step 2: Ask User (if allow_user_override is true)
Present the scale options:

> **Testing Depth Selection**
>
> | Scale | Description | Time Target |
> |-------|-------------|-------------|
> | **Quick** | Smoke test level — core flows only | ~30 min |
> | **Standard** | Balanced coverage — all features | ~2-4 hours |
> | **Enterprise** | Full depth — security + performance + compliance | ~1-2 days |
>
> Current default: `{default_scale}`
>
> Which depth would you like? (or press Enter for default)

### Step 3: Load Scale Profile
Read `_sdet/config/scale-profiles.yaml` and load the selected profile.
Pass the profile instructions to the executing agent.

### Step 4: Apply to Agent
The agent adjusts its behavior based on the scale:
- **Test case counts** per feature
- **Risk assessment depth**
- **Automation scope**
- **API coverage breadth**
- **Review requirement** (optional → recommended → mandatory)
- **Extra categories** (security, performance, accessibility, compliance)

## Integration
Each agent's YAML has a `scale:` section with per-level instructions.
The scale profile from `scale-profiles.yaml` provides the global constraints.
The agent's own scale section provides agent-specific adjustments.
