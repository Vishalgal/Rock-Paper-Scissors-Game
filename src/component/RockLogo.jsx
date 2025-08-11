import RockImg from "../assets/images/icon-rock.svg";

export default function RockLogo({hendelClick}) {
    return (
        <button
            value="rock"
            className="h-[75%] w-[75%] bg-white rounded-full flex items-center justify-center shadow-[inset_0_0.3em_0_hsl(0,0%,85%)] cursor-pointer before:w-[100%] before:h-[100%] before:absolute before:rounded-full before:bg-linear-0 before:from-[hsl(349,70%,52%)] before:to-[hsl(349,70%,56%)] before:-z-1 before:shadow-[0_0.3em_0_#00000061,0_0.3em_0_hsl(349,70%,56%)]"
            onClick={hendelClick}
        >
            <img className="md:w-[45%]" src={RockImg} alt="Rock Image" />
        </button>
    );
}
