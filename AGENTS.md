# Agent instructions

`README.md` describes the pages, the media folders and the commands.

## Preview URL

After pushing to a pull request, always give the user the preview URL once it is available, with a link straight to
each page that changed.

- Workers Builds deploys every push to a branch. `.github/workflows/preview-comment.yml` then writes the URL in the
  pull request's "Preview" comment, as `https://<preview name>.park.is`. Take it from there, don't guess it.
- It is available when that comment shows the pushed commit and "Deployed". If the build is still running, say so and
  give the URL when it's ready. If it failed, say that too: the URL still serves the last successful deployment.

## Image generation

Generate images with OpenAI's GPT Image 2.6, with these settings on every request:

| Parameter | Value |
| --- | --- |
| `model` | `gpt-image-2.6-sunburst` (detailed work and edits) or `gpt-image-2.6-flare` (fast iteration) |
| `quality` | `"low"` |
| `background` | `"transparent"` |
| `output_format` | `"png"` or `"webp"`: a transparent background needs one of them |

- **Batch:** always send image requests through the Batch API, even for a single image, unless the user says otherwise.
  That is a job on `/v1/batches` with `/v1/images/generations` or `/v1/images/edits` as its endpoint. If a job is
  refused, for example with `model_not_found`, tell the user and ask. Don't switch to synchronous requests or to
  another model on your own.
- **Prompt:** also say what must be absent (backdrop, floor, shadow, reflection, glow). Otherwise the model can stand
  the subject on a white studio background even with `background: "transparent"`.
- **Key:** read it from `OPENAI_API_KEY`. Never print it or commit it.

This applies to new images. Leave the ones already in the repo as they are unless asked to replace them.
