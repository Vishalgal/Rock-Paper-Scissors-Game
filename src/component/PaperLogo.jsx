import PaperImg from "../assets/images/icon-paper.svg";

export default function PaperLogo({hendelClick}) {
    return (
        <button
            value="paper"
            className="h-[75%] w-[75%] bg-white rounded-full flex items-center justify-center shadow-[inset_0_0.3em_0_hsl(0,5%,85%)] cursor-pointer before:w-[100%] before:h-[100%] before:absolute before:rounded-full before:bg-linear-0 before:from-[hsl(230,89%,62%)] before:to-[hsl(230,89%,65%)] before:-z-1 before:shadow-[0_0.3em_0_#00000030,0_0.3em_0_hsl(230,89%,62%)]"
            onClick={hendelClick}
        >
            <img className="md:w-[45%]" src={PaperImg} alt="Paper Image" />
        </button>
    );
}
