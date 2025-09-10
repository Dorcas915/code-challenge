// Net Salary Calculator (Kenya - 2025)
// Calculates Net Salary by applying statutory deductions: PAYE, SHIF, NSSF, and Housing Levy

// PAYE (Pay As You Earn) progressive tax calculation with personal relief (Ksh 2,400)
function calculatePAYE(salary) {
  let tax = 0;

  if (salary <= 24000) tax = salary * 0.10; 
  else if (salary <= 32333) tax = (24000 * 0.10) + ((salary - 24000) * 0.25);
  else if (salary <= 500000) tax = (24000 * 0.10) + (8333 * 0.25) + ((salary - 32333) * 0.30);
  else if (salary <= 800000) tax = (24000 * 0.10) + (8333 * 0.25) + ((500000 - 32333) * 0.30) + ((salary - 500000) * 0.325);
  else tax = (24000 * 0.10) + (8333 * 0.25) + ((500000 - 32333) * 0.30) + (300000 * 0.325) + ((salary - 800000) * 0.35);

  return Math.max(tax - 2400, 0); // Deduct personal relief
}

// SHIF (Social Health Insurance Fund) = 2.75% of gross salary
const calculateSHIF = gross => gross * 0.0275;

// NSSF (National Social Security Fund)
// - Tier I: 6% of basic salary up to Ksh 8,000
// - Tier II: 6% of the amount above 8,000 up to 72,000
function calculateNSSF(basic) {
  const tierI = Math.min(basic, 8000) * 0.06;
  const tierII = basic > 8000 ? Math.min(basic - 8000, 64000) * 0.06 : 0;
  return tierI + tierII;
}

// Housing Levy = 1.5% of gross salary
const calculateHousingLevy = gross => gross * 0.015;

// Main function to calculate Net Salary
function calculateNetSalary(basic, benefits) {
  const gross = basic + benefits; // Gross = Basic Salary + Benefits
  const payee = calculatePAYE(gross);
  const shif = calculateSHIF(gross);
  const nssf = calculateNSSF(basic);
  const housingLevy = calculateHousingLevy(gross);

  const net = gross - (payee + shif + nssf + housingLevy); // Net after deductions

  return { gross, payee, shif, nssf, housingLevy, net };
}

// Example usage
console.log(calculateNetSalary(60000, 10000));