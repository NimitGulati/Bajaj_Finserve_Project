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

const lcm = (a, b) => {
  return Math.abs(a * b) / gcd(a, b);
};

const calculateLCM = (arr) => {
  return arr.reduce((acc, num) => lcm(acc, num));
};

module.exports = { calculateLCM };
