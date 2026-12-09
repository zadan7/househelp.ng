import { createRoot } from "react-dom/client";

const roots = new WeakMap();

function render(element, container) {
  let root = roots.get(container);

  if (!root) {
    root = createRoot(container);
    roots.set(container, root);
  }

  root.render(element);
}

export default { render };