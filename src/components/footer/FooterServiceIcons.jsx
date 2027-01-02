import {
    BriefcaseBusiness,
    GraduationCap,
    Plane,
} from "lucide-react";

const services = [
    {
        label: "Study",
        icon: GraduationCap,
    },
    {
        label: "Work",
        icon: BriefcaseBusiness,
    },
    {
        label: "Travel",
        icon: Plane,
    },
];

export default function FooterServiceIcons() {
    return (
        <ul
            aria-label="Our services"
            className="
                mt-4
                flex
                flex-wrap
                justify-center
                gap-2
                lg:justify-start
            "
        >
            {services.map((service) => {
                const Icon = service.icon;

                return (
                    <li key={service.label}>
                        <span
                            className="
                                inline-flex
                                min-h-9
                                items-center
                                gap-2
                                rounded-full
                                border
                                border-white/30 shadow-xs
                                bg-primary
                                px-3
                                text-xs
                                font-semibold
                                text-white
                            "
                        >
                            <Icon
                                aria-hidden="true"
                                className="size-3.5 text-white"
                            />
                            {service.label}
                        </span>
                    </li>
                );
            })}
        </ul>
    );
}
