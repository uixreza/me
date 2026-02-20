type Props = {
  text: string;
};

export const Green = ({ text }: Props) => {
  return (
    <span className="inline-flex items-center bg-green-100 text-green-800 ring-green-200 hover:ring-2 transition-all text-[8px] md:text-[10px] font-medium px-2.5 py-0.5 rounded-full dark:bg-green-300 dark:text-green-900">
      <span className="w-2 h-2 me-1 bg-green-900 rounded-full"></span>
      {text}
    </span>
  );
};
export const Orange = ({ text }: Props) => {
  return (
    <span className="inline-flex items-center bg-orange-100 text-orange-800 hover:ring-2 transition-all ring-orange-200 text-[8px] md:text-[10px] font-medium px-2.5 py-0.5 rounded-full dark:bg-orange-300 dark:text-orange-900">
      <span className="w-2 h-2 me-1 bg-orange-900 rounded-full"></span>
      {text}
    </span>
  );
};
