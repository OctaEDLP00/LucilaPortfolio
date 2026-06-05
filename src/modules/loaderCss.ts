export default (rawStyles: string) => {
  const styles = new CSSStyleSheet();
  styles.replaceSync(rawStyles);
  return styles;
};
