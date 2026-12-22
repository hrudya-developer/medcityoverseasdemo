import {
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
} from "react-icons/fa";
import { AiOutlineYoutube } from "react-icons/ai";

const socialLinks = [
    {
        name: "Instagram",
        href: "https://www.instagram.com/medcitystudyabroad?igsh=Nmt2dGZqbjNrZDVk&utm_source=qr",
        icon: FaInstagram,
    },
    {
        name: "Facebook",
        href: "https://www.facebook.com/share/1D8vQXJskS/?mibextid=wwXIfr",
        icon: FaFacebookF,
    },
    {
        name: "LinkedIn",
        href: "https://in.linkedin.com/company/medcity-study-abroad",
        icon: FaLinkedinIn,
    },
    {
        name: "YouTube",
        href: "https://youtube.com/@medcitystudyabroad?si=eU1G7UToEzt_H2yj",
        icon: AiOutlineYoutube,
    },
];

export default function BottomBar() {
    return (
        <div
            className="
                relative
                z-10
                w-full
                border-t
                border-white/[0.07]
                bg-white/[0.02]
            "
        >
            <div
                className="
                    mx-auto
                    flex
                    max-w-[1600px]
                    flex-col
                    items-center
                    justify-between
                    gap-3
                    px-6
                    py-3

                    sm:flex-row
                    sm:px-8

                    lg:px-10
                "
            >
                <p
                    className="
                        text-xs
                        font-bold
                        uppercase
                        tracking-[0.16em]
                        text-white/50
                    "
                >
                    Follow Medcity
                </p>

                <nav aria-label="Medcity social media links">
                    <ul className="flex items-center gap-2.5">
                        {socialLinks.map((social) => {
                            const Icon = social.icon;

                            return (
                                <li key={social.name}>
                                    <a
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Follow Medcity Study Abroad on ${social.name}`}
                                        title={`Medcity on ${social.name}`}
                                        className="
                                            group
                                            flex
                                            size-9
                                            items-center
                                            justify-center
                                            rounded-xl
                                            border
                                            border-white/10
                                            bg-white/[0.035]
                                            text-base
                                            text-white/65
                                            transition-all
                                            duration-200
                                            hover:-translate-y-0.5
                                            hover:border-primary/40
                                            hover:bg-primary/15
                                            hover:text-white
                                            focus-visible:outline-none
                                            focus-visible:ring-2
                                            focus-visible:ring-primary
                                            focus-visible:ring-offset-2
                                            focus-visible:ring-offset-[#090b14]
                                        "
                                    >
                                        <Icon
                                            aria-hidden="true"
                                            className="transition-transform duration-200 group-hover:scale-110"
                                        />
                                    </a>
                                </li>
                            );
                        })}
                    </ul>
                </nav>
            </div>
        </div>
    );
}
