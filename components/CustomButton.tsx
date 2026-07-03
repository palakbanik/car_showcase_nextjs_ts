"use client";
import { CustomButtonProps } from "@/types";
import Image from "next/image";

export default function CustomButton({
    btnType,
    isDisable = false,
    containerStyles,
    handleClick,
    title,
}: CustomButtonProps) {
    return (
        <button
            type={btnType || "button"}
            disabled={isDisable}
            className={`custom-btn ${containerStyles}`}
            onClick={handleClick}
        >
            <span className={`flex-1`}>{title}</span>
        </button>
    );
}
