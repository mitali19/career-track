import classNames from "classnames";
import { twMerge } from "tailwind-merge";

const cn = (...inputs) => {
  const classes = classNames(inputs);
  const finalClasses = twMerge(classes);
  return finalClasses;
};

export default cn;
