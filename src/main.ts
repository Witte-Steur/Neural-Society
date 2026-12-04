const node = document.querySelector<HTMLDivElement>('#node');

if (!node) {
  throw new Error("Element '#node' not found");
}

node.innerHTML = `
  <h1>Neural Society</h1>
`;
