import { _decorator, Button, Color, Component, Node, Sprite } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('ButtonColor')
export class ButtonColor extends Component {

    private _button: Button = null;

    public onClick: any;
    public color: Color = null;


    start() {
        this._button = this.getComponent(Button);
        this._button.node.on(Button.EventType.CLICK, this.onClick, this);
    }
    protected onDestroy(): void {
        if (this._button) {
            this._button.node.off(Button.EventType.CLICK, this.onClick, this);
        }
    }
    public setColor(color: Color) {
        this.color = color;
        const sprite = this.getComponent(Sprite);
        if (sprite) {
            sprite.color = color;
        }
    }
   
}


