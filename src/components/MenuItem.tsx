import { useState } from 'react';
import type { MenuOptionsProps, MenuProps } from '../types/MenuProps';
import { MenuCard } from './MenuCard';

function MenuItem({
  name,
  ingredients,
  price,
  extra,
  picture,
  options = [],
}: MenuProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    console.log('Modal close');
    setIsModalOpen(false);
  };
  return (
    <div className="menu-item" id="open-food-Modal" onClick={openModal}>
      <MenuCard
        isOpen={isModalOpen}
        onClose={closeModal}
        name={name}
        ingredients={ingredients}
        price={price}
        extra={extra}
        picture={picture}
        options={options}
      />
      <img
        src={picture}
        className="object-center rounded-2xl mr-2 border grow shrink basis-[20%] max-w-[50%] max-h-[80%] min-h-[50%]"
      />
      {/* className="object-center rounded-2xl mr-2 border grow shrink basis-[20%]
      w-[clamp(30%,40%,50%)]" */}
      <div className="h-full flex flex-col justify-between items-center px-2 grow basis-[60%]">
        <h1 className="text-[clamp(1.5rem,2.5vw,2rem)] font-bold">{name}</h1>
        <Price_Tag price={price} options={options} />
      </div>
    </div>
  );
}

interface PriceOptions {
  price: number;
  options: MenuOptionsProps[];
}
const Price_Tag = ({ price, options }: PriceOptions) => {
  if (options.length) {
    return (
      <label className="price-tag-option">
        {options.map((opt, index) => {
          return (
            <div key={index} className="">
              {opt.type}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;$
              {opt.price.toString()}
            </div>
          );
        })}
      </label>
    );
  }
  return <label className="price-tag">${price}</label>;
};
export default MenuItem;
