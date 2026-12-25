# Agent instructions

`README.md` describes the pages, the media folders and the commands.

## Image generation

Generate images with OpenAI's GPT Image 2.6, with these settings on every request:

| Parameter | Value |
| --- | --- |
| `model` | `gpt-image-2.6-sunburst` (detailed work and edits) or `gpt-image-2.6-flare` (fast iteration) |
| `quality` | `"low"` |
| `background` | `"transparent"` |
| `output_format` | `"png"` or `"webp"`: a transparent background needs one of them |

- **Batch:** send a set of images as one Batch API job (`/v1/batches`, with `/v1/images/generations` or
  `/v1/images/edits` as its endpoint). If the job fails validation with `model_not_found`, send the same requests
  one by one to that endpoint instead. Don't change the model.
- **Prompt:** also say what must be absent (backdrop, floor, shadow, reflection, glow). Otherwise the model can stand
  the subject on a white studio background even with `background: "transparent"`.
- **Key:** read it from `OPENAI_API_KEY`. Never print it or commit it.

This applies to new images. Leave the ones already in the repo as they are unless asked to replace them.
