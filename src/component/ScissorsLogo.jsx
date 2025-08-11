import ScissorsImg from "../assets/images/icon-scissors.svg";

export default function ScissorsLogo({hendelClick}) {
    return (
        <button
            value="scissors"
            className="h-[75%] w-[75%] bg-white rounded-full flex items-center justify-center shadow-[inset_0_0.3em_0_hsl(0,0%,85%)] cursor-pointer  before:w-[100%] before:h-[100%] before:absolute before:rounded-full before:bg-linear-0 before:from-[hsl(40,84%,49%)] before:to-[hsl(40,84%,53%)] before:-z-1 before:shadow-[0_0.3em_0_#00000061,0_0.3em_0_hsl(40,84%,53%)]"
            onClick={hendelClick}
        >
            <img className="md:w-[45%]" src={ScissorsImg} alt="Scissors Image" />
        </button>
    );
}
