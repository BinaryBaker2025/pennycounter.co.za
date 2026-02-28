import packageCatalog from "../../assets/data/package-catalog.json";

export function formatCurrency(amount) {
  return `R${Number(amount).toLocaleString("en-ZA")}`;
}

export function getPackageById(packageId) {
  return packageCatalog.find((item) => item.id === packageId) || null;
}

export function getPurchasablePackages() {
  return packageCatalog.filter((item) => item.purchasable && item.amountZar !== null);
}

export { packageCatalog };
