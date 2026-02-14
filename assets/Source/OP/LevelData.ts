// import { _decorator, Component, Node } from 'cc';
// const { ccclass, property } = _decorator;

import { Color, Vec2 } from "cc";
import { ColorUltils } from "./ColorUltils";

// @ccclass('LevelData')
export class LevelData {
    public maxChanges: number;
    public colors: string[];
    public target: number;
    public data: number[];
    public rows: number;
    public columns: number;


    public getColors(): Color[] {
        const colors: Color[] = [];
        for (const colorStr of this.colors) {
            const color = ColorUltils.parseHtmlString(colorStr);
            colors.push(color);
        }
        return colors;
    }
    public getTargetColor(): Color {
        const colorStr = this.colors[this.target];
        const color = ColorUltils.parseHtmlString(colorStr);
        return color;
    }

    public getValueAt(x: number, y: number): number 
    {
        return this.data[y * this.columns + x]; 
    }


    public getColorAt(position: Vec2): Color {
        let cellColor: Color;

        const cellValue = this.getValueAt(position.x, position.y);
        if (cellValue != -1)
        {
            console.log(this.colors[cellValue]);
            cellColor = ColorUltils.parseHtmlString(this.colors[cellValue]);
        }
        else
        {
            cellColor = Color.GRAY;
        }
        return cellColor;
    }
}


