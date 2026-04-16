import { motion } from "framer-motion";
const Button = ({ text, className }) => {
  return (
    <motion.button
      drag
      dragSnapToOrigin
      dragDirectionLock
      style={{ backgroundImage: `url('/images/webp/btn-bg-image.webp')` }}
      className={`${className} bg-cover bg-center text-xs sm:text-base  flex justify-center items-center leading-230 cursor-pointer duration-300 ease-linear hover:-translate-y-1`}
    >
      {text}
    </motion.button>
  );
};

export default Button;
