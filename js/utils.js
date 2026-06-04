/**
 * Helper utility to load HTML components asynchronously and inject them into the DOM
 * @param {string} targetId The ID of the container element
 * @param {string} filePath The path to the HTML template file
 */
export async function loadComponent(targetId, filePath) {
  try {
    const response = await fetch(filePath);
    if (!response.ok) {
      throw new Error(`Failed to fetch component from ${filePath} (Status: ${response.status})`);
    }
    const html = await response.text();
    const container = document.getElementById(targetId);
    if (container) {
      container.innerHTML = html;
    } else {
      console.warn(`Target container #${targetId} not found in the DOM.`);
    }
  } catch (error) {
    console.error(`Error loading component [${filePath}]:`, error);
  }
}
