import { _decorator, Component, JsonAsset, Node } from 'cc';
import { LevelData } from './LevelData';
const { ccclass, property } = _decorator;

@ccclass('LevelDatabase')
export class LevelDatabase extends Component {
    @property({
        type: LevelData
    })
    public levels: LevelData[] = [];

    @property({
        type: JsonAsset
    })
    public levelDatas: JsonAsset[] = [];

    // protected start(): void {
        
    // }

    public getLevelData(levelIndex: number): LevelData {
        this.levels = [];
        for (let i = 0; i < this.levelDatas.length; i++) {
            const rawData = this.levelDatas[i].json; // object thường
            const levelData = Object.assign(new LevelData(), rawData); // chuyển thành instance của LevelData
            this.levels.push(levelData);
        }
        if (levelIndex >= 0 && levelIndex < this.levels.length) {
            return this.levels[levelIndex];
        } else {
            console.log(this.levels.length);
            console.warn(`Level index ${levelIndex} is out of bounds.`);
            return null;
        }
    }
    
}


