declare module "*.jsx" {
  const C: () => JSX.Element;
  export default C;
}

// The scale list lives in a plain .js file the app loads at runtime; declare it so
// TypeScript tests can import it.
declare module "@/scalesData" {
  export const DEFAULT_SCALES: any[];
}
