import React from "react";
import PaperLogo from "../component/PaperLogo";
import RockLogo from "../component/RockLogo";
import ScissorsLogo from "../component/ScissorsLogo";

export default function Page1({hendelClick}) {
    return (
        <div className="h-49 w-50 mt-41 relative bg-contain bg-no-repeat bg-[url(./assets/images/bg-triangle.svg)] md:h-74 md:w-80 md:mt-22.5">
            <div className="h-32.5 w-32.5 flex items-center justify-center -translate-x-[41%] -translate-y-[46%] md:h-49 md:w-49">
                <PaperLogo hendelClick={hendelClick} />
            </div>
            <div className="h-32.5 w-32.5 flex items-center justify-center translate-x-[100%] -translate-y-[146%] md:h-49 md:w-49">
                <ScissorsLogo hendelClick={hendelClick} />
            </div>
            <div className="h-32.5 w-32.5 flex items-center justify-center translate-x-[30%] -translate-y-[130%] md:h-49 md:w-49">
                <RockLogo hendelClick={hendelClick} />
            </div>
        </div>
    );
}
