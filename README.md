# easyEditor

A lightweight WYSIWYG HTML editor that works directly with form submission.

---

## Features

- No build step
- Works with plain HTML
- Form-based submission
- HTML output (no complex JSON)
- Easy integration with PHP / FastAPI / Node
- Custom fonts supported through `editorSettings.typography.fonts`
- Programmatic control (API available)

---

## Quick Start

```html
<link rel="stylesheet" href="easyEditor.css">
<script src="easyEditor.js"></script>

<form method="post">
  <div id="editor"></div>
  <button id="save" type="submit">Submit</button>
</form>

<script>
easyEditor.mount("editor", {
  editorId: "editor",
  sharedSaveButtonId: "save"
});
</script>
```

---

## How it works

1. Write content in the editor
2. Submit via form
3. Receive HTML on the server
4. Store and render

---

## Example (PHP)

```php
$content = $_POST['editor']['html'];
file_put_contents("content.html", $content);
```

---

## Output Rendering

Wrap your content:

```html
<div class="easy-editor-content">
  <!-- saved HTML here -->
</div>
```

Apply viewer CSS for consistent rendering.

---

## Language

Default: English

Switch to Korean:

```js
easyEditor.mount("editor", {
  editorId: "editor",
  lang: "ko"
});
```

---

## Advanced Usage

easyEditor supports programmatic control for automation and AI agents.

See:

- [Automation / AI Agent Usage](./docs/advanced/automation.html)

---

## Documentation

- [English Docs](./docs/index.html)
- [Korean Docs](./docs/ko/index.html)

Local paths:

- `/docs/`
- `/docs/ko/`

Custom font options are documented in [Options](./docs/options.html).

---

## Demo

Open:

`/index.html`

---

## License

See [LICENSE](./LICENSE) file for usage terms.
