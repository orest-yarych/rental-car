import Loader from '@/components/Loader/Loader';

export default function CarDetailsLoading() {
  return (
    <Loader
      fullScreen
      title="Loading car details..."
      description="Please wait while we fetch the car information"
    />
  );
}
