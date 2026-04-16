const Heading = ({ heading, className }) => {
  return (
    <h2 className={`${className} leading-230 uppercase`}>{heading}</h2>
  );
};

export default Heading;
