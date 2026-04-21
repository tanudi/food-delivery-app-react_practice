export default function Button({ children, textOnly, classNames, ...props }) {
  let cssClasses = textOnly ? "text-button" : "button";
  cssClasses += " " + classNames;
  return (
    <button {...props} className={cssClasses}>
      {children}
    </button>
  );
}
