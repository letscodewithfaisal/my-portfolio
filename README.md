# Faisal Siddiqui — Frontend Developer

This portable edition includes the deployed React frontend, blog artwork, portrait, intro audio and original résumé.

## Run on Windows

1. Install Node.js 24 with npm. Extract the ZIP.
2. Open the folder containing package.json in VS Code and open Terminal > New Terminal.
3. Run npm ci, followed by npm run dev.
4. Open the local URL printed by Vite. Start at the homepage to see the intro.

## Static deployment

Run npm run build. The dist folder contains the static website. For Vercel use the Vite preset and dist output. The email form opens a draft in the visitor's email app.

This export uses public/resume.pdf. Review the file before publishing. Replacing that file on a static host requires a new deployment. Your existing private site continues to support updates at /manage. Files uploaded to cloud storage are not included in this ZIP.

## Hosted version

The hosted folder preserves the original server source, build scripts, manifest and package settings for reference. To reconstruct the Sites checkout in a separate copy, move hosted/scripts, hosted/worker and hosted/.openai to the project root and replace package.json with hosted/original-package.json. The hosted build needs Bash. The manager requires Sites authentication and an R2 bucket called BUCKET. Do not expose the Worker directly on a host that accepts user-supplied identity headers.
