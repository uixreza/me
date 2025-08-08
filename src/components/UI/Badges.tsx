type Props = {
  text: string;
};
export const Green = ({ text }: Props) => {
  return (
    <span className=" text-xs  me-2 px-2.5 py-0.5 rounded-full bg-green-900 text-green-300 font-bold">
      {text}
    </span>
  );
};
