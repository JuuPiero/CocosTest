import { _decorator, Button, Color, Component, Node, Sprite, Vec2 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('Cell')
export class Cell extends Component {

    private _button: Button = null;

    @property({ type: Color })
    public color: Color = null;

    @property({ type: Vec2 })
    public position: Vec2 = null;

    @property({ type: Boolean })
    public canChange: boolean = true;

    public onClick: any;

    start() {
        this._button = this.getComponent(Button);
        this._button.node.on(Button.EventType.CLICK, this.onButtonClick, this);
    }
    protected onDestroy(): void {
        if (this._button) {
            this._button.node.off(Button.EventType.CLICK, this.onButtonClick, this);
        }
    }

    onButtonClick() {
        // console.log("Button clicked!");
        this.onClick();
    }

    public setColor(color: Color) {
        this.color = color;
        const sprite = this.getComponent(Sprite);
        if (sprite) {
            sprite.color = color;
        }
        // console.log(`Cell color set to: ${color}`);
    }
}


