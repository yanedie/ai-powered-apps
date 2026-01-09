import useReview from '@/hooks/useReview';
import StarRating from './StarRating';

export type Props = {
  productId: number;
};

const ReviewList = ({ productId }: Props) => {
  const { data, isLoading, error } = useReview(productId);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div>
      {data?.reviews.map((r) => (
        <div key={r.id} className="flex flex-col gap-5">
          <div className="font-semibold">{r.author}</div>
          <div>
            <StarRating value={r.rating} />
          </div>
          <p className="py-2">{r.content}</p>
        </div>
      ))}
    </div>
  );
};

export default ReviewList;
