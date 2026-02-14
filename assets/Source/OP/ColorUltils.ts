import { Color } from "cc";


export class ColorUltils {
    public static parseHtmlString(hex: string): Color {
        // Xóa dấu #
        hex = hex.replace('#', '');

        // Nếu là dạng RRGGBB thì thêm alpha = FF
        if (hex.length === 6) {
            hex += 'FF';
        }

        if (hex.length !== 8) {
            console.error('Hex color không hợp lệ:', hex);
            return new Color(255, 255, 255, 255);
        }

        const r = parseInt(hex.substring(0, 2), 16);
        const g = parseInt(hex.substring(2, 4), 16);
        const b = parseInt(hex.substring(4, 6), 16);
        const a = parseInt(hex.substring(6, 8), 16);

        return new Color(r, g, b, a);
    }

    public static isSameColor(c1: Color, c2: Color): boolean {
    return (
        c1.r === c2.r &&
        c1.g === c2.g &&
        c1.b === c2.b &&
        c1.a === c2.a
    );
}
}


