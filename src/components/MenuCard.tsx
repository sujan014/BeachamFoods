import { useEffect, useRef } from 'react';
import type { ModalProps } from '../types/ModalProps';
import './components.css';

export const MenuCard = ({
  isOpen,
  onClose,
  name,
  ingredients,
  price,
  extra,
  picture,
  options = [],
}: ModalProps) => {
  const modalRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const modal = modalRef.current;
    if (!modal) return;
    if (isOpen && !modal.open) {
      modal.showModal();
    } else if (!isOpen && modal.open) {
      console.info('Closing modal');
      modal.close();
    }
  }, [isOpen]);

  const handleModalClose = () => {
    onClose();
    modalRef.current?.close();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === 'Escape') {
      handleModalClose();
    }
  };

  return (
    <dialog
      id="food-modal"
      ref={modalRef}
      onKeyDown={handleKeyDown}
      onClose={onClose}
    >
      <div className="modal-card relative">
        <button
          className="w-10 h-10 rounded-md absolute top-1 right-1 border-2 border-purple-500 bg-purple-500 text-(--text-invert) font-bold hover:scale-105"
          onClick={handleModalClose}
          type="button"
        >
          X
        </button>
        <h1 className="text-[clamp(1.5rem,2.5vw,2rem)] font-bold mt-1 mb-3">
          {name}
        </h1>
        <div className="grid place-items-center">
          <img
            src={picture}
            className="object-center aspect-square h-[clamp(200px,40vw,300px)] min-w-[200px] rounded-lg"
          />
        </div>
        <p className="text-(--text-h)">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            className="inline mr-2"
          >
            <rect width="18" height="18" x="3" y="3" rx="2" />
            <path d="M7 8h10" strokeWidth={3} />
            <path d="M7 12h10" strokeWidth={3} />
            <path d="M7 16h10" strokeWidth={3} />
          </svg>
          {ingredients}
        </p>
        <p className="text-(--text-h)">{extra}</p>
        {options.length > 0 ? (
          <p className="font-extrabold text-[clamp(1rem,2vw,2rem) text-(--text-h) w-[60%]">
            Price
            {options.map((option, index) => (
              <div
                className="w-full flex justify-between items-center border my-1 px-2"
                key={index}
              >
                <span>{option.type}</span>
                <span>$ {option.price}</span>
              </div>
            ))}
          </p>
        ) : (
          <p className="font-extrabold text-[clamp(1rem,2vw,2rem) text-(--text-h) w-[60%] border flex justify-between items-center my-1 px-2 ">
            <span>Price</span> <span>$ {price}</span>
          </p>
        )}
      </div>
    </dialog>
  );
};
