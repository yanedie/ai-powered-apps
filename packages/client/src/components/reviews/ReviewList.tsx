import useReview from '@/hooks/useReview';
import StarRating from './StarRating';
import Skeleton from 'react-loading-skeleton';

export type Props = {
  productId: number;
};

const ReviewList = ({ productId }: Props) => {
  const { data, isLoading, error } = useReview(productId);

  if (isLoading) {
    return (
      <div className="flex flex-col gap-5">
        {[1, 2, 3].map((s) => (
          <div key={s}>
            <Skeleton width={150} />
            <Skeleton width={100} />
            <Skeleton count={2} />
          </div>
        ))}
      </div>
    );
  }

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
