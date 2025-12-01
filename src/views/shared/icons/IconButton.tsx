import React, { FC } from "react";

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  primary?: boolean;
}

const IconButton: FC<Props> = ({ children, primary, ...props }) => (
  <button
    className={`button--icon ${primary ? "button--primary" : ""}`}
    {...props}
  >
    {children}
  </button>
);

export default IconButton;
