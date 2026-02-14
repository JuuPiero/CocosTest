import { _decorator, Asset, CCFloat, CCString, Component, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('Config')
export class Config extends Asset {
    @property(CCString)
    public itemName: string = "";
    @property(CCFloat)
    public speed: number = 10;
}


