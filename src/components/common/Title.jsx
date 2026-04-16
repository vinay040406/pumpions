const Title = ({ title, className }) => {
  return (
    <span className={`${className} leading-204 uppercase`}>
      {title}
    </span>
  );
};

export default Title;
