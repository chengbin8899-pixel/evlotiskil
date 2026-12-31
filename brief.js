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

;(()=>{const hints={"silk-square-scarf": "Sample review: From artwork to a finished scarf\nFocus: Custom silk scarves for corporate gifts\nPlease quote sample costs, lead time and minimum quantity per design.", "scarf-buying-guide": "Sample review: 65 cm vs 90 cm silk scarf for artwork\nFocus: Bespoke silk scarves for museums\nPlease quote sample costs, lead time and minimum quantity per design.", "65cm-printed-silk-square": "Sample review: Framing a 65 cm printed silk square\nHow much room does the border need?\nPlease quote sample costs, lead time and minimum quantity per design.", "90cm-double-sided-silk-scarf": "Sample review: Checking a two-sided design\nFocus: Double sided silk scarf printing\nPlease quote sample costs, lead time and minimum quantity per design.", "silk-scarf-border-proof": "Sample review: Before you release the artwork\nFocus: Silk scarf artwork template\nPlease quote sample costs, lead time and minimum quantity per design.", "private-label": "Sample review: Planning a private label collection\nFocus: Private label silk accessories\nPlease quote sample costs, lead time and minimum quantity per design.", "skinny-silk-ribbon-scarf": "Sample review: Designing a skinny silk ribbon scarf\nWhat shows when tied?\nPlease quote sample costs, lead time and minimum quantity per design.", "53cm-silk-bandana": "Sample review: Try the fold before printing\nFocus: Custom silk bandanas\nPlease quote sample costs, lead time and minimum quantity per design.", "70cm-silk-satin-square": "Sample review: Working with a reflective surface\nWhere should the signature sit?\nPlease quote sample costs, lead time and minimum quantity per design.", "silk-jacquard-square": "Sample review: Reading a woven motif\nHow does the design change in motion?\nPlease quote sample costs, lead time and minimum quantity per design.", "110cm-oversized-silk-square": "Sample review: Two ways to view a large print\nHow does the pattern fall over the shoulder?\nPlease quote sample costs, lead time and minimum quantity per design.", "silk-sleep-mask": "Sample review: Choosing a mask for a retail or travel range\nFocus: Private label silk sleep masks\nPlease quote sample costs, lead time and minimum quantity per design.", "classic-silk-sleep-mask": "Sample review: A starting point for a custom silk sleep mask\nWhat should the wearer check?\nPlease quote sample costs, lead time and minimum quantity per design.", "adjustable-silk-eye-mask": "Sample review: Testing an adjustable silk eye mask\nWhere does the slider rest?\nPlease quote sample costs, lead time and minimum quantity per design.", "3d-contoured-silk-eye-mask": "Sample review: Checking the shape after packing\nDoes the contour recover?\nPlease quote sample costs, lead time and minimum quantity per design.", "wide-band-silk-wrap-sleep-mask": "Sample review: Compare the band at the temple\nWhat changes during side sleeping?\nPlease quote sample costs, lead time and minimum quantity per design.", "embroidered-silk-sleep-mask": "Sample review: Checking the stitched logo\nFocus: Custom embroidered silk sleep masks\nPlease quote sample costs, lead time and minimum quantity per design.", "custom-printed-silk-sleep-mask": "Sample review: Placing a print on a curved panel\nHow should I crop the design?\nPlease quote sample costs, lead time and minimum quantity per design.", "silk-eye-mask-travel-pouch-set": "Sample review: Branded silk sleep masks for travel kits\nWill the mask fit the pouch?\nPlease quote sample costs, lead time and minimum quantity per design.", "sleep-mask-buying-guide": "Sample review: Adjustable vs fixed strap silk sleep mask\nFocus: Silk eye mask sample checklist\nPlease quote sample costs, lead time and minimum quantity per design.", "silk-shawl": "Sample review: Choosing silk shawls and wraps\nHow do I order custom silk shawls wholesale?\nPlease quote sample costs, lead time and minimum quantity per design.", "shawl-buying-guide": "Sample review: Silk chiffon vs georgette shawl\nFocus: How to compare silk shawl samples\nPlease quote sample costs, lead time and minimum quantity per design.", "lightweight-silk-chiffon-shawl": "Sample review: Reviewing sheer fabric\nDoes the print remain visible?\nPlease quote sample costs, lead time and minimum quantity per design.", "silk-satin-evening-wrap": "Sample review: Check the finish in evening light\nWhich side faces out?\nPlease quote sample costs, lead time and minimum quantity per design.", "printed-silk-georgette-shawl": "Sample review: Checking the repeat\nDoes the design meet at the ends?\nPlease quote sample costs, lead time and minimum quantity per design.", "ombre-silk-chiffon-wrap": "Sample review: Placing the colour transition\nWhere should the fade begin?\nPlease quote sample costs, lead time and minimum quantity per design.", "silk-crepe-de-chine-long-scarf": "Sample review: Following the grain\nWill a stripe hang straight?\nPlease quote sample costs, lead time and minimum quantity per design.", "woven-silk-jacquard-stole": "Sample review: Private label silk stoles\nWhere should the label go?\nPlease quote sample costs, lead time and minimum quantity per design.", "silk-fabrics": "Sample review: Comparing fabric quotes\nSilk fabric by the metre or by the yard?\nPlease quote sample costs, lead time and minimum quantity per design.", "19-momme-silk-charmeuse": "Sample review: Testing a satin face\nFocus: 19 momme silk charmeuse fabric\nPlease quote sample costs, lead time and minimum quantity per design.", "14-momme-silk-twill": "Sample review: Silk twill fabric for scarf printing\nWhat should a test print show?\nPlease quote sample costs, lead time and minimum quantity per design.", "16-momme-silk-crepe-de-chine": "Sample review: Comparing texture and movement\nHow much cloth should I sample?\nPlease quote sample costs, lead time and minimum quantity per design.", "silk-pillowcase": "Sample review: Building a pillowcase range\nFocus: Private label silk pillowcases\nPlease quote sample costs, lead time and minimum quantity per design.", "silk-scrunchies": "Sample review: Planning a colour assortment\nFocus: Private label silk scrunchies\nPlease quote sample costs, lead time and minimum quantity per design.", "collection": "Sample review: Choosing your first sample\nFocus: Custom silk scarf printing\nPlease quote sample costs, lead time and minimum quantity per design."};const k=new URLSearchParams(location.search).get("check");if(Object.prototype.hasOwnProperty.call(hints,k)&&!field("requirements").value)field("requirements").value=hints[k]})();
