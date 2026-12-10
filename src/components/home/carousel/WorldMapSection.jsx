
"use client";

import WorldMap, {
    DEFAULT_MARKERS,
    DEFAULT_ARCS,
} from "@/components/lightswind/world-map";

const WorldMapSection = () => {
    return (
        <div className="
            relative
            h-full
            w-full
            overflow-hidden
        ">
            <WorldMap
                markers={DEFAULT_MARKERS}
                arcs={DEFAULT_ARCS}
                pulse={true}
                markerColor="#f0ea2c"
                pulseColor="#ff8eae"
                dotColor="rgba(255,255,255,0.52)"
                enableTooltips={true}
            />
        </div>
    );
};

export default WorldMapSection;
