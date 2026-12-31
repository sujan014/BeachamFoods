export interface MenuProps {
  name: string;
  ingredients: string;
  price: number;
  extra: string;
  picture: string;
  options?: MenuOptionsProps[];
}

export interface MenuOptionsProps {
  type: string;
  price: number;
}
