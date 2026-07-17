import { useState } from "react";

type UseToggleArray = [boolean, () => void];

export const useToogle = (initialValue: boolean = false): UseToggleArray => {
  const [value, setValue] = useState<boolean>(initialValue);

  const toggle = () => {
    setValue((prev) => !prev);
  };

  return [value, toggle];
};

// Reference
// const [isModalOpen, toggleModal] = useToggle(false);
