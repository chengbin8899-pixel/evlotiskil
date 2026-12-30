const form = document.querySelector("#brief-form");
const product = document.querySelector("#product");
const output = document.querySelector("#brief-output");
const status = document.querySelector("#brief-status");
const build = document.querySelector("#build-brief");
const copy = document.querySelector("#copy-brief");
const download = document.querySelector("#download-brief");
const email = document.querySelector("#email-brief");

const requestedProduct = new URLSearchParams(window.location.search).get("product");
if ([...product.options].some((option) => option.value === requestedProduct)) {
  product.value = requestedProduct;
}
const field = id => document.getElementById(id);
const fabricFields = field('fabric-fields');
function setUnits(){
 const mm = product.selectedOptions[0].dataset.weight;
 fabricFields.hidden = !mm;
 field('unit').textContent = mm ? 'Metres' : 'Pieces';
 field('weight').value = mm || '';
 fabricFields.querySelectorAll('input,select').forEach(el => el.disabled = !mm);
}
product.addEventListener('change',setUnits);
setUnits();
build.disabled = false;

function generateBrief() {
  if (!form.reportValidity()) return;
  const quantity = document.querySelector("#quantity").value;
  const market = document.querySelector("#market").value.trim();
  const notes = document.querySelector("#requirements").value.trim();
  output.value = [
    "Yantivelle Silk | Project brief",
    "",
    "Product: " + product.selectedOptions[0].text,
    "Estimated quantity: " + (quantity || "To be confirmed"),
    "Unit: " + field('unit').textContent,
    ...(fabricFields.hidden ? [] : ['weight','width','finish','shade','sample'].map((id,i) =>
      ['Momme','Usable width (cm)','Finish','Colour split','Sample'][i]+': '+(field(id).value||'To discuss'))),
    "Destination market: " + (market || "To be confirmed"),
    "",
    "Project requirements:",
    notes || "To be confirmed",
  ].join("\n");
  copy.disabled = false;
  download.disabled = false;
  email.disabled = false;
  status.textContent = "Brief ready.";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  generateBrief();
});
build.addEventListener("click", generateBrief);
form.addEventListener("input", () => {
  if (!output.value) return;
  copy.disabled = true;
  download.disabled = true;
  email.disabled = true;
  status.textContent = "Generate again to include your changes.";
});

copy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(output.value);
    status.textContent = "Brief copied.";
  } catch {
    output.focus();
    output.select();
    status.textContent = "Text selected. Use your copy shortcut.";
  }
});

download.addEventListener("click", () => {
  const file = new Blob([output.value], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = "Yantivelle-Silk-project-brief.txt";
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  status.textContent = "Download started.";
});

email.addEventListener("click", () => {
  const subject = encodeURIComponent("Yantivelle Silk inquiry: " + product.selectedOptions[0].text);
  const body = encodeURIComponent(output.value.replace(/\n/g, "\r\n"));
  window.location.href = "mailto:" + email.dataset.email + "?subject=" + subject + "&body=" + body;
});
