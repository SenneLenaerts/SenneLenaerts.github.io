---
# Copy this file to _projects/<project-name>.md (lowercase, hyphens) to add a project.
# Files starting with "_" are ignored, so this template never shows on the site.
# Leave a field blank (nothing after the colon) when you have nothing for it yet;
# never write "" because empty quotes still count as a value.
# "needed" fields should always be filled; the page hides blank optional ones.

# Heading
title: "Project Title"            # needed
kind: prototype                   # needed: project or prototype (which section of the Projects page)
status: in_progress               # needed: in_progress, completed or on_hold
year: 2026                        # recommended
order: 10                         # optional: lower numbers show first

# Details
summary: "One or two sentences for the card, the home carousel and link previews."  # needed: 1-2 sentences for the card, home carousel and link previews
made_for: "Game Jam"              # recommended: game jam, school project, personal...
role: "Game Designer & Developer" # recommended: what you did
team_size: "3"                    # recommended
team:                             # optional: list of teammates' names
  - "Name"
duration: "2 Days"                # recommended: e.g. 2 Days
engine: "Unity"                   # optional: e.g. Unity, Unreal, Godot
platforms:                        # optional: list, e.g. - "Windows"
  - "Windows"
tags:                             # recommended: list of what you contributed
  - "Game design"
  - "Game development"
play_url:                         # optional: itch.io (or other) link, adds a Play bar
links:                            # optional: list of - label: / url: pairs for the sidebar
  - label: "Source code"
    url: "https://github.com/..."

# Media (files in ContentFiles/Projects/<Name>/)
thumbnail: "/ContentFiles/Projects/ProjectName/thumbnail.webp"  # needed unless there is a video/poster: card and info panel image
thumbnail_alt: "What the thumbnail shows"  # needed with a thumbnail: describe the image
video:                            # optional: muted trailer, -web.mp4 under ~10 MB
poster:                           # optional: still shown before the video loads
gallery:                          # recommended: list of - image: / alt: pairs
  - image: "/ContentFiles/Projects/ProjectName/screenshot-01.webp"
    alt: "What this screenshot shows"

# Home page carousel
featured: false                   # optional: true to show it on the home page
featured_order: 1                 # optional: slide position
---

Write the project page here in Markdown: the pitch, your role, the design problem,
what you tried, and what you would change. It is shown under "About this project".
Use ## headings to split it into sections, and ![alt text](/ContentFiles/...) for images.
