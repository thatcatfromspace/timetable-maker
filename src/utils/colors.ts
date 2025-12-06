// HSL based color generation for premium look

const PREDEFINED_COLORS = [
    'hsl(210, 80%, 60%)', // Blue
    'hsl(150, 60%, 45%)', // Green
    'hsl(280, 70%, 60%)', // Purple
    'hsl(30, 90%, 60%)',  // Orange
    'hsl(340, 80%, 60%)', // Pink
    'hsl(180, 70%, 45%)', // Teal
    'hsl(45, 90%, 55%)',  // Yellow
    'hsl(0, 70%, 60%)',   // Red
    'hsl(250, 60%, 65%)', // Indigo
];


// Map specific subjects to specific color indices
const subjectColorMap: Record<string, number> = {};
let nextColorIndex = 0;


const getBaseSubjectName = (courseName: string): string => {
    // Attempt to extract base subject name to group Theory/Lab
    // e.g., "Computer Networks" vs "Computer Networks Lab"
    return courseName.toLowerCase().replace(/\s+lab$|laboratory$/i, '').trim();
}

/**
 * Generates or retrieves a color for a given subject.
 * Returns an object with { bg, border, text }
 */
export const getSubjectColor = (_courseCode: string, courseName: string, isLab: boolean) => {
    const baseName = getBaseSubjectName(courseName);

    // Check if we already assigned a color to this base subject
    let colorIndex = subjectColorMap[baseName];

    if (colorIndex === undefined) {
        colorIndex = nextColorIndex % PREDEFINED_COLORS.length;
        subjectColorMap[baseName] = colorIndex;
        nextColorIndex++;
    }

    // Theory gets the solid premium color (maybe slightly lighter for readability)
    // Lab gets a lighter version or a different shade.
    // Actually, clean timeless design: 
    // Theory: Light pastel background, Darker border/text.
    // Lab: different variant.

    // Let's go with:
    // Theory: standard pastel from our list.
    // Lab: slightly different hue or saturation? 
    // User said "similarly colored".

    // const baseHue = PREDEFINED_COLORS[colorIndex];

    // Let's just use the index to pick from our palette.
    // We will use CSS variables or inline styles.

    const hueVal = getHueFromHSL(PREDEFINED_COLORS[colorIndex]);

    // Design system:
    // Theory: lighter background, strong border.
    // Lab: slightly darker background (or vice versa) to distinguish, but same Hue.

    if (isLab) {
        // Lab: Transparent/lighter version
        return {
            bg: `hsla(${hueVal}, 70%, 90%, 1)`,
            border: `hsla(${hueVal}, 70%, 40%, 0.5)`,
            text: `hsla(${hueVal}, 90%, 25%, 1)`
        };
    } else {
        // Theory: Stronger but still pastel-ish
        return {
            bg: `hsla(${hueVal}, 80%, 96%, 1)`, // Very light
            border: `hsla(${hueVal}, 80%, 60%, 1)`, // Solid border
            text: `hsla(${hueVal}, 90%, 20%, 1)`
        };
    }
};

function getHueFromHSL(hslString: string): number {
    const match = hslString.match(/hsl\((\d+)/);
    return match ? parseInt(match[1]) : 0;
}
