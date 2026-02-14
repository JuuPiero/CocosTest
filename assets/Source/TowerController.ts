import { _decorator, Component, Node, RigidBody2D, Vec2 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('TowerController')
export class TowerController extends Component {


    @property({
        type: RigidBody2D
    })
    public body: RigidBody2D = null;

    start() {
        this.body = this.getComponent(RigidBody2D);
        
    }

    update(deltaTime: number) {
        this.body.linearVelocity = new Vec2(-4, 0);
    }
    
}


