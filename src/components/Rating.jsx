

const Rating = ({value}) => {
  const stars = Array(value).fill("★")
  return (
    <>
      {
        stars.map((start, index) => <span key={index}>{start}</span>)
      }
    </>
  );
};

export default Rating;
