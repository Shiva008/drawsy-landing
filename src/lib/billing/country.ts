export const billingCountryHeaders = (
  request: Request,
): Record<string, string> => {
  const edgeCountry = request.headers
    .get("x-vercel-ip-country")
    ?.trim()
    .toUpperCase();
  const localCountry =
    process.env.NODE_ENV === "development"
      ? process.env.DRAWSY_BILLING_COUNTRY?.trim().toUpperCase()
      : undefined;
  const country = edgeCountry || localCountry;

  if (!country || !/^[A-Z]{2}$/.test(country)) return {};
  return { "x-drawsy-billing-country": country };
};
