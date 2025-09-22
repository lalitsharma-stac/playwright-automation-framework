export async function waitForSeconds(seconds) {
  await new Promise(resolve => setTimeout(resolve, seconds * 1000));
}
