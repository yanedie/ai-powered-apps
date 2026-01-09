import { FaRegStar, FaStar } from 'react-icons/fa';

type Props = {
  value: number;
};
const StarRating = ({ value }: Props) => {
  // `i + 1` is important! Without this, the array would be [0,1,2,3,4]
  const placeholders = Array.from({ length: 5 }, (_, i) => i + 1);
  return (
    <div className="flex flex-1 text-yellow-500">
      {placeholders.map((p) =>
        p <= value ? <FaStar key={p} /> : <FaRegStar key={p} />
      )}
    </div>
  );
};

export default StarRating;
