export const validatePostcode = (postcode) => {
  const londonPostcodeRegex = /^([A-Z]{1,2}\d[A-Z\d]? ?\d[A-Z]{2})$/i;
  return londonPostcodeRegex.test(postcode?.trim());
};