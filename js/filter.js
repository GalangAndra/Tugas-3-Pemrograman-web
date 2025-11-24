Vue.filter("currency", function (value) {
  if (!value && value !== 0) return "Rp. 0";
  const number = parseFloat(value);
  if (isNaN(number)) return "Rp. 0";
  return "Rp. " + number.toLocaleString("id-ID");
});

Vue.filter("unit", function (value) {
  if (!value && value !== 0) {
    return "0 buah";
  }
  const number = parseInt(value);
  if (isNaN(number)) {
    return "0 buah";
  }
  return `${number} buah`;
});
