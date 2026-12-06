//your JS code here. If required.
function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function showMessage() {
  const text = document.getElementById("text").value;
  const delay = Number(document.getElementById("delay").value);
  const output = document.getElementById("output");

  await wait(delay);
  output.textContent = text;
}

document.getElementById("btn").addEventListener("click", showMessage);