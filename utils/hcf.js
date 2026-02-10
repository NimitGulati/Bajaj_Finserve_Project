const gcd = (a, b) => {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    const temp = b;
    b = a % b;
    a = temp;
  }
  return a;
};

const calculateHCF = (arr) => {
  return arr.reduce((acc, num) => gcd(acc, num));
};

module.exports = { calculateHCF };
