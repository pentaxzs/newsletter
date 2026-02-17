# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Communication Guidelines

**IMPORTANT**: All responses, explanations, and output must be in Korean (한글). This includes:
- Tool call descriptions
- Explanations of changes made
- Error messages and debugging information
- Code comments when adding new functionality
- All communication with the user

## Project Overview

This is a landing page for "Maker's Note" newsletter service - a weekly newsletter that delivers stories and concerns from IT professionals across 5 different locations.

## Running the Application

```bash
cd /Users/kenny/Documents/VisualStudio_CCode/newsletter
open index.html
```

Opens the newsletter landing page in the default browser on macOS.

## Architecture

**File structure**:
- `index.html` - Main HTML structure
- `styles.css` - All styling and responsive design
- `script.js` - Interactive features (smooth scroll, form validation, animations)

**Tech stack**: Pure HTML/CSS/JavaScript (no frameworks)

**Design style**: Minimal/Modern with blue accent colors

**Responsive breakpoints**:
- Mobile: 320px~767px
- Tablet: 768px~1023px
- Desktop: 1024px+

**Color scheme**:
- Primary: #2563eb (Blue - IT professionalism)
- Secondary: #64748b (Gray - neutral)
- Background: #ffffff (White)
- Text: #1e293b (Dark gray)
- Accent: #3b82f6 (Light blue - CTA)

**Page sections**:
1. Hero - Project title and CTA
2. About - Project introduction
3. Authors - 5 authors grid (5 columns desktop, 3 tablet, 1 mobile)
4. Subscribe - Email subscription form
5. Footer - Copyright and contact

**Mailing service**: Maker's Note
**Publishing cycle**: Weekly

## Features

- Smooth scroll navigation
- Fade-in animations on scroll
- Form validation for email input
- Hover effects on cards and buttons
- Privacy policy checkbox for GDPR compliance
