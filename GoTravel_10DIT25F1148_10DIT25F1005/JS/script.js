const range = document.getElementById("yearsResidency");
const rangeValue = document.getElementById("rangeValue");

// set value awal (optional tapi bagus)
rangeValue.textContent = range.value;

// bila slider gerak
range.addEventListener("input", function () {
    rangeValue.textContent = range.value;
});