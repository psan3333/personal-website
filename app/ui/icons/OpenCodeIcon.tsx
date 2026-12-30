"use client";

import type { IconType } from "react-icons/lib";
import Image from "next/image";

const OpenCodeIcon: IconType = ({ size, className }) => {
    return (
        <Image
            className={className}
            src="/opencode-dark.svg"
            width={size as number}
            height={size as number}
            alt="OpenCode brand Icon"
        />
    );
};

export default OpenCodeIcon;
