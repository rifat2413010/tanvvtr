interface Props {
  label?: string;
  onClick?: () => void;
  href?: string;
}

const ContactButton = ({ label = "Contact Me", onClick, href = "#contact" }: Props) => {
  const className =
    "inline-block rounded-full text-white font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base transition-transform hover:scale-105";
  const style = {
    background:
      "linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)",
    boxShadow:
      "0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset",
    outline: "2px solid white",
    outlineOffset: "-3px",
    fontFamily: "'Kanit', sans-serif",
  } as React.CSSProperties;

  if (onClick) {
    return (
      <button onClick={onClick} className={className} style={style}>
        {label}
      </button>
    );
  }
  return (
    <a href={href} className={className} style={style}>
      {label}
    </a>
  );
};

export default ContactButton;
