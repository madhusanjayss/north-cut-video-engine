# North Cut video production

The current Blender engine is in **north-cut/Engine8**. The Blender R7 source, older Lock versions, Last Marble, channel skill and editorial boards are also included. Use a working copy for rendering because the generation tools can update tracked snapshots.

## Set up a Windows PC

Install Git with Git LFS, Python 3.12 with the Windows py launcher, Blender 5.3.1 and FFmpeg with ffprobe, libass and libx264. Ensure the command-line tools are on PATH. Use a short local path and a supported graphics driver. Allow several GB for the clone and environment, plus substantially more space for full sequences.

```powershell
git lfs install
git clone https://github.com/madhusanjayss/north-cut-video-engine.git
Set-Location north-cut-video-engine
.\Setup-Engine8.ps1
```

For a custom Blender location pass -Blender "D:\Blender\blender.exe" to setup and --blender to build.py. Setup pulls LFS files, checks SHA-256, creates a virtual environment, installs pinned dependencies and renders a draft to north-cut/Engine8/stills/28708.png. Use Git clone rather than a browser ZIP. On a new checkout, python verify_media.py checks all original LFS payloads before edits. Regenerated Blender files can legitimately change hashes.

## Render

From the repository root after setup, try a single beat before committing to a full render. The end index is exclusive.

```powershell
.\.venv\Scripts\python.exe north-cut/Engine8/build.py frames --quality draft --first 0 --end 1
.\.venv\Scripts\python.exe north-cut/Engine8/build.py full --quality main
```

Full mode renders all 142 beats and assembles the film using audio/sound.m4a and the chapter and caption files. Results go under Engine8/delivery. Optional Rhubarb Lip Sync 1.14.0 on PATH enables phoneme analysis. The facial system has an audio-energy fallback. External executables, browser profiles, credentials, system fonts and exported movies are excluded. For new narration provide your own authorized voice workflow. Last Marble only has the recorded takes that existed in the original project. See its README for unfinished narration. Legacy Node projects need their own npm dependencies. Some historical analysis scripts assume a particular workspace layout and external video references.

## Asset credits

The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217. See Engine8/assets/animations/external/READMEFIRST.txt for the BVH conversion credits and sources.json for individual URLs, hashes and Mesh2Motion provenance. Third-party materials retain their terms.
