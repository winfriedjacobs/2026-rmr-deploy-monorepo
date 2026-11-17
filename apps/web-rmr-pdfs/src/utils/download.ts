/**
 * Downloads a file from the specified URL and saves it with the given filename.
 *
 * @param {string} url - The URL of the file to download.
 * @param {string} filename - The desired name for the downloaded file.
 * @return {void} - Does not return a value.
 */
export function downloadFile(url: string, filename: string): void {
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Opens a file in a new browser tab.
 *
 * @param {string} url - The URL of the file to be opened.
 * @return {void} This function does not return a value.
 */
export function showFile(url: string): void {
  window.open(url, "_blank");
}
