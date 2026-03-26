# sovereign-launcher
Minimal shared entry point for the Sovereign app ecosystem.

Sovereign Launcher is the shared entry point for the Sovereign app ecosystem.
It is responsible for:
presenting available Sovereign applications
showing auth-aware entry behavior
providing a coherent portfolio starting point
keeping app navigation simple and predictable
It is not responsible for:
authentication authority
app-specific business logic
embedded cross-app state
becoming a full platform shell by accident
Sovereign Core Auth remains the identity and session authority. Sovereign Launcher remains a minimal entry layer.
