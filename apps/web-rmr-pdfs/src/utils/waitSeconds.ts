export async function waitSeconds(numberOfSeconds: number) {
  await new Promise((resolve) => setTimeout(resolve, numberOfSeconds * 1000));
}
