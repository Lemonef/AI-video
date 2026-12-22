import {Config} from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);

// Off: worktrees share node_modules by a link, and a sandboxed builder cannot clear a cache that another render rewrote (EPERM, 2026-12-23).
Config.setCachingEnabled(false);
