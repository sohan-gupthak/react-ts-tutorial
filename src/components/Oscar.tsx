type OscarType = {
  children: React.ReactNode;
};

export const Oscar = (props: OscarType) => {
  return <h1>{props.children}</h1>;
};
