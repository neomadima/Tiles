function calculate() {
  const areaPerBox = parseFloat(document.getElementById('areaPerBox').value);
  const pricePerBox = parseFloat(document.getElementById('pricePerBox').value);
  const areaNeeded = parseFloat(document.getElementById('areaNeeded').value);
  const cementPrice = parseFloat(document.getElementById('cementPrice').value);
  const groutPrice = parseFloat(document.getElementById('groutPrice').value);

  if (!areaPerBox || !pricePerBox || !areaNeeded || !cementPrice || !groutPrice) {
    document.getElementById('result').innerHTML = `<strong>Please fill in all fields.</strong>`;
    return;
  }

  // Tile Calculations
  const exactBoxes = areaNeeded / areaPerBox;
  const boxesNeeded = Math.ceil(exactBoxes);
  const exactTileCost = exactBoxes * pricePerBox;
  const totalTileCost = boxesNeeded * pricePerBox;

  // Cement: 1 bag covers 3m²
  const cementBags = Math.ceil(areaNeeded / 3);
  const totalCementCost = cementBags * cementPrice;

  // Grout: 1 pack covers 12m²
  const groutPacks = Math.ceil(areaNeeded / 12);
  const totalGroutCost = groutPacks * groutPrice;

  document.getElementById('result').innerHTML = `
    <h3>Results:</h3>
    <p><strong>Exact Boxes Needed:</strong> ${exactBoxes.toFixed(2)}</p>
    <p><strong>Rounded Boxes Needed:</strong> ${boxesNeeded}</p>
    <p><strong>Total Tile Cost (Full Boxes):</strong> R ${totalTileCost.toFixed(2)}</p>

    <hr/>

    <p><strong>Cement Bags Needed (3m²/bag):</strong> ${cementBags}</p>
    <p><strong>Total Cement Cost:</strong> R ${totalCementCost.toFixed(2)}</p>

    <p><strong>Grout Packs Needed (12m²/pack):</strong> ${groutPacks}</p>
    <p><strong>Total Grout Cost:</strong> R ${totalGroutCost.toFixed(2)}</p>

    <hr/>

    <h4><strong>Total Cost (All):</strong> R ${(totalTileCost + totalCementCost + totalGroutCost).toFixed(2)}</h4>
  `;
}